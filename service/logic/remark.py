"""write_remark (spec 5.3, AG-1 to AG-7): one Bedrock Converse call, forced through a tool schema."""

import json
import os
import time
from pathlib import Path

import boto3
from aws_lambda_powertools import Logger, Tracer
from aws_lambda_powertools.utilities import parameters
from botocore.config import Config

from service.models.events import EventIn, Evidence

logger = Logger()
tracer = Tracer()

MAX_CHARS = 140
PROMPT = (Path(__file__).parent / 'prompt.md').read_text()
TOOL = {
    'toolSpec': {
        'name': 'write_remark',
        'description': 'Show the snitch remark on the TV.',
        'inputSchema': {
            'json': {
                'type': 'object',
                'properties': {
                    'text': {'type': 'string', 'description': 'The remark, at most 140 characters, names the profile that watched ahead.'},
                    'spice': {'type': 'integer', 'minimum': 1, 'maximum': 5, 'description': 'How spicy the remark is, 1 mild to 5 savage.'},
                },
                'required': ['text', 'spice'],
            }
        },
    }
}

_client = None
_client_key = None


def bedrock():
    """bedrock-runtime client authenticated with the Bedrock API key from Secrets Manager (bedrock-access.md, AG-6)."""
    global _client, _client_key
    secret = parameters.get_secret(os.environ['BEDROCK_SECRET_ARN'], transform='json', max_age=300)
    if _client is None or secret['api_key'] != _client_key:
        os.environ['AWS_BEARER_TOKEN_BEDROCK'] = secret['api_key']  # botocore sends it as the Bearer header
        _client = boto3.client(
            'bedrock-runtime',
            region_name=secret['region'],
            config=Config(connect_timeout=3, read_timeout=10, retries={'total_max_attempts': 1}),
        )
        _client_key = secret['api_key']
    return _client


@tracer.capture_method
def write_remark(event: EventIn, evidence: list[Evidence]) -> tuple[str, int]:
    facts = {
        'watching_now': {'profile': event.profile, 'show': event.show, 'season': event.season, 'episode': event.episode},
        'evidence': [e.model_dump(exclude={'last_seen'}) for e in evidence],
    }
    start = time.perf_counter()
    response = bedrock().converse(
        modelId=os.environ['MODEL_ID'],
        system=[{'text': PROMPT}],
        messages=[{'role': 'user', 'content': [{'text': json.dumps(facts)}]}],
        inferenceConfig={'temperature': 0.9, 'maxTokens': 200},
        toolConfig={'tools': [TOOL], 'toolChoice': {'tool': {'name': 'write_remark'}}},
    )
    latency_ms = round((time.perf_counter() - start) * 1000)
    tool_input = next((c['toolUse']['input'] for c in response['output']['message']['content'] if 'toolUse' in c), {})
    logger.info('bedrock remark', extra={'latency_ms': latency_ms, 'model_output': tool_input, 'usage': response.get('usage')})
    return check_remark(tool_input, evidence)


def check_remark(tool_input: dict, evidence: list[Evidence]) -> tuple[str, int]:
    """AG-4: cut text to 140 chars, clamp spice to 1-4, fall back to a template on empty text. Every change is logged."""
    text = str(tool_input.get('text') or '').strip()
    if not text:
        top = evidence[0]
        text = (
            f'{top.profile} has already seen this. {top.times}×.'
            if top.times
            else f'{top.profile} already got as far as S{top.furthest.season}E{top.furthest.episode}.'
        )
        logger.warning('AG-4 empty text, used template', extra={'text': text})
    if len(text) > MAX_CHARS:
        logger.warning('AG-4 text cut', extra={'original': text})
        text = text[:MAX_CHARS].rstrip()
    try:
        raw_spice = int(tool_input.get('spice'))
    except (TypeError, ValueError):
        raw_spice = 3
        logger.warning('AG-4 spice missing, used 3', extra={'spice': tool_input.get('spice')})
    spice = min(4, max(1, raw_spice))
    if spice != raw_spice:
        logger.warning('AG-4 spice clamped', extra={'original': raw_spice, 'spice': spice})
    return text, spice
