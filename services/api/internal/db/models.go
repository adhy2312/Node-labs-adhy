package db

import (
	"time"

	"github.com/google/uuid"
)

type User struct {
	ID           uuid.UUID `json:"id"`
	Username     string    `json:"username"`
	Email        string    `json:"email"`
	PasswordHash string    `json:"password_hash"`
	CreatedAt    time.Time `json:"created_at"`
	UpdatedAt    time.Time `json:"updated_at"`
}

type EngineeringProfile struct {
	UserID               uuid.UUID `json:"user_id"`
	FullName             *string   `json:"full_name"`
	Bio                  *string   `json:"bio"`
	Company              *string   `json:"company"`
	Location             *string   `json:"location"`
	PortfolioUrl         *string   `json:"portfolio_url"`
	Skills               []string  `json:"skills"`
	ComplexityMetrics    []byte    `json:"complexity_metrics"`
	SimulationExperience []byte    `json:"simulation_experience"`
	Certifications       []string  `json:"certifications"`
	IsVerified           bool      `json:"is_verified"`
	CreatedAt            time.Time `json:"created_at"`
	UpdatedAt            time.Time `json:"updated_at"`
}

type Organization struct {
	ID           uuid.UUID `json:"id"`
	Name         string    `json:"name"`
	BillingEmail string    `json:"billing_email"`
	CreatedAt    time.Time `json:"created_at"`
	UpdatedAt    time.Time `json:"updated_at"`
}

type OrganizationMember struct {
	OrganizationID uuid.UUID `json:"organization_id"`
	UserID         uuid.UUID `json:"user_id"`
	Role           string    `json:"role"`
	CreatedAt      time.Time `json:"created_at"`
}

type Repository struct {
	ID             uuid.UUID  `json:"id"`
	OwnerID        *uuid.UUID `json:"owner_id"`
	OrganizationID *uuid.UUID `json:"organization_id"`
	Name           string     `json:"name"`
	Description    *string    `json:"description"`
	IsPrivate      bool       `json:"is_private"`
	CreatedAt      time.Time  `json:"created_at"`
	UpdatedAt      time.Time  `json:"updated_at"`
}
