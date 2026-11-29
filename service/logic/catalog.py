"""Read-only video catalog (spec 5.4, 5.5). Loaded once per container from catalog.json next to this file."""

import json
from pathlib import Path

from service.models.videos import VideoDetail, VideoSummary

_CATALOG = {v['id']: VideoDetail.model_validate(v) for v in json.loads((Path(__file__).parent / 'catalog.json').read_text())}


def list_videos(video_type: str | None = None) -> list[VideoSummary]:
    return [
        VideoSummary.model_validate(v.model_dump(include=set(VideoSummary.model_fields)))
        for v in _CATALOG.values()
        if video_type is None or v.type == video_type
    ]


def get_video(video_id: str) -> VideoDetail | None:
    return _CATALOG.get(video_id)
