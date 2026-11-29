"""GET /videos and GET /videos/{id}: the read-only catalog for the TV browse and detail screens (spec 5.4, 5.5)."""

import json

from aws_lambda_powertools import Logger
from aws_lambda_powertools.event_handler import Response, content_types
from aws_lambda_powertools.event_handler.router import APIGatewayHttpRouter

from service.logic.catalog import get_video, list_videos
from service.models.videos import VideoList

logger = Logger()
router = APIGatewayHttpRouter()

VIDEO_TYPES = {'series', 'movie'}


def _error(status: int, code: str, message: str) -> Response:
    return Response(status_code=status, content_type=content_types.APPLICATION_JSON, body=json.dumps({'error': {'code': code, 'message': message}}))


@router.get('/videos')
def videos():
    video_type = router.current_event.get_query_string_value('type')
    if video_type is not None and video_type not in VIDEO_TYPES:
        return _error(400, 'INVALID_REQUEST', 'type must be series or movie')
    result = list_videos(video_type)
    logger.info('list videos', extra={'type': video_type, 'count': len(result)})
    return VideoList(videos=result).model_dump(mode='json')


@router.get('/videos/<video_id>')
def video(video_id: str):
    detail = get_video(video_id)
    logger.info('get video', extra={'video_id': video_id, 'found': detail is not None})
    if detail is None:
        return _error(404, 'NOT_FOUND', 'That video is not in the catalog.')
    return detail.model_dump(mode='json')
