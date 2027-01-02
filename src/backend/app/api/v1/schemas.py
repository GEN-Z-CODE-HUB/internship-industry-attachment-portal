from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class StrictModel(BaseModel):
    model_config = ConfigDict(extra="forbid")


class LoginRequest(StrictModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class TokenResponse(StrictModel):
    access_token: str
    token_type: Literal["bearer"] = "bearer"
    expires_in: int = Field(gt=0)


class ProvisionUserRequest(StrictModel):
    email: EmailStr
    password: str = Field(min_length=12, max_length=128)
    role: Literal["student", "company_representative", "university_supervisor", "university_administrator"]
    full_name: str | None = Field(default=None, min_length=2, max_length=200)
    student_number: str | None = Field(default=None, min_length=2, max_length=50)
    programme: str | None = Field(default=None, min_length=2, max_length=200)


class UserResponse(StrictModel):
    id: str
    email: EmailStr
    role: str
    is_active: bool


class CompanyCreate(StrictModel):
    name: str = Field(min_length=2, max_length=200)
    registration_number: str | None = Field(default=None, max_length=100)
    address: str | None = Field(default=None, max_length=300)


class CompanyResponse(StrictModel):
    id: str
    name: str
    registration_number: str | None
    address: str | None
    status: str
    submitted_at: datetime
    reviewed_at: datetime | None


class CompanyDecision(StrictModel):
    decision: Literal["approved", "rejected"]


class OpportunityCreate(StrictModel):
    title: str = Field(min_length=3, max_length=200)
    description: str = Field(min_length=10, max_length=5000)
    location: str = Field(min_length=2, max_length=200)
    duration_months: int = Field(ge=1, le=24)
    application_deadline: datetime


class OpportunityUpdate(StrictModel):
    title: str | None = Field(default=None, min_length=3, max_length=200)
    description: str | None = Field(default=None, min_length=10, max_length=5000)
    location: str | None = Field(default=None, min_length=2, max_length=200)
    duration_months: int | None = Field(default=None, ge=1, le=24)
    application_deadline: datetime | None = None
    status: Literal["draft", "published", "closed", "archived"] | None = None


class OpportunityResponse(StrictModel):
    id: str
    company_id: str
    title: str
    description: str
    location: str
    duration_months: int
    application_deadline: datetime
    status: str


class ApplicationCreate(StrictModel):
    opportunity_id: str = Field(min_length=36, max_length=36)
    cover_note: str | None = Field(default=None, max_length=5000)


class ApplicationDecision(StrictModel):
    decision: Literal["accepted", "rejected"]


class ApplicationResponse(StrictModel):
    id: str
    student_id: str
    opportunity_id: str
    status: str
    cover_note: str | None
    submitted_at: datetime
    decided_at: datetime | None


class InterviewCreate(StrictModel):
    scheduled_at: datetime
    location: str = Field(min_length=2, max_length=300)


class InterviewOutcome(StrictModel):
    outcome: Literal["passed", "failed"]


class InterviewResponse(StrictModel):
    id: str
    application_id: str
    scheduled_at: datetime
    location: str
    outcome: str | None
    outcome_at: datetime | None


class PlacementCreate(StrictModel):
    application_id: str = Field(min_length=36, max_length=36)
    start_date: datetime
    end_date: datetime


class PlacementResponse(StrictModel):
    id: str
    application_id: str
    responsible_representative_id: str
    start_date: datetime
    end_date: datetime
    status: str
    created_at: datetime


class LogbookCreate(StrictModel):
    entry_date: datetime
    title: str = Field(min_length=3, max_length=200)
    content: str = Field(min_length=10, max_length=10000)


class LogbookUpdate(StrictModel):
    entry_date: datetime | None = None
    title: str | None = Field(default=None, min_length=3, max_length=200)
    content: str | None = Field(default=None, min_length=10, max_length=10000)


class LogbookResponse(StrictModel):
    id: str
    student_id: str
    entry_date: datetime
    title: str
    content: str
    created_at: datetime
    updated_at: datetime


class ReportCreate(StrictModel):
    title: str = Field(min_length=3, max_length=200)
    content: str = Field(min_length=10, max_length=20000)


class ReportSubmit(StrictModel):
    pass


class ReportResponse(StrictModel):
    id: str
    owner_id: str
    title: str
    content: str
    status: str
    submitted_at: datetime | None
    created_at: datetime
