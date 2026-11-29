"""Contract of spec section 5: POST /events request and response."""

from datetime import UTC

from pydantic import AwareDatetime, BaseModel, ConfigDict, Field, field_validator


class EventIn(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    device_id: str = Field(min_length=1, max_length=64)
    profile: str = Field(min_length=1, max_length=30)
    app: str = Field(min_length=1, max_length=30)
    show: str = Field(min_length=1, max_length=100)
    season: int = Field(ge=1, le=99)
    episode: int = Field(ge=1, le=99)
    ts: AwareDatetime

    @field_validator('ts')
    @classmethod
    def to_utc(cls, value):
        return value.astimezone(UTC)


class Episode(BaseModel):
    season: int
    episode: int


class Evidence(BaseModel):
    profile: str
    app: str
    season: int
    episode: int
    times: int
    last_seen: str
    days_ago: int
    furthest: Episode


class Overlay(BaseModel):
    text: str
    spice: int = Field(ge=1, le=5)
    duration_sec: int
    evidence: list[Evidence]


class EventOut(BaseModel):
    event_id: str
    overlay: Overlay | None
