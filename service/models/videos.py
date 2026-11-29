"""Contract of spec 5.4 and 5.5: GET /videos and GET /videos/{id}."""

from datetime import date
from typing import Literal

from pydantic import BaseModel, Field, computed_field


class VideoSummary(BaseModel):
    """One card in the catalog row. `title` is the `show` the TV sends in POST /events."""

    id: str
    type: Literal['series', 'movie']
    title: str
    year: int
    genres: list[str]
    rating: str  # maturity rating, e.g. TV-14
    imdb_rating: float | None = None
    seasons_count: int
    image_url: str | None = None


class EpisodeItem(BaseModel):
    episode: int = Field(ge=1, le=99)
    title: str
    synopsis: str
    duration_min: int
    release_date: date
    thumbnail_url: str | None = None


class Season(BaseModel):
    season: int = Field(ge=1, le=99)
    episodes: list[EpisodeItem]


class VideoDetail(BaseModel):
    """The detail page: hero, metadata, cast and every season we have."""

    id: str
    type: Literal['series', 'movie']
    title: str
    year: int
    genres: list[str]
    rating: str
    imdb_rating: float | None = None
    image_url: str | None = None
    tagline: str | None = None
    synopsis: str
    cast: list[str]
    subtitles: bool = True
    included_with_prime: bool = True
    duration_min: int | None = None  # movies only
    seasons: list[Season] = []

    @computed_field
    @property
    def seasons_count(self) -> int:
        return len(self.seasons)


class VideoList(BaseModel):
    videos: list[VideoSummary]
