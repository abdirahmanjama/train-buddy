from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class ApiModel(BaseModel):
    # Fields are snake_case in Python but camelCase in the JSON,
    # so `origin_id` here is read from and written as `originId`.
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


class Station(ApiModel):
    id: str
    name: str
    code: str
    country_code: str
    latitude: float
    longitude: float


class Price(ApiModel):
    amount: int  # in pence
    currency: str


class Journey(ApiModel):
    id: str
    origin_id: str
    destination_id: str
    depart_at: str
    arrive_at: str
    price: Price
    changes: int
    carrier: str
    is_cancelled: bool
    disruption_message: str | None = None
