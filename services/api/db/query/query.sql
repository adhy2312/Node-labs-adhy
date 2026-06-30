-- name: CreateUser :one
INSERT INTO users (
    username, email, password_hash
) VALUES (
    $1, $2, $3
) RETURNING *;

-- name: GetUser :one
SELECT * FROM users
WHERE id = $1 LIMIT 1;

-- name: GetUserByUsername :one
SELECT * FROM users
WHERE username = $1 LIMIT 1;

-- name: CreateEngineeringProfile :one
INSERT INTO engineering_profiles (
    user_id, full_name, bio, company, location, portfolio_url, skills
) VALUES (
    $1, $2, $3, $4, $5, $6, $7
) RETURNING *;

-- name: CreateOrganization :one
INSERT INTO organizations (
    name, billing_email
) VALUES (
    $1, $2
) RETURNING *;

-- name: AddOrganizationMember :one
INSERT INTO organization_members (
    organization_id, user_id, role
) VALUES (
    $1, $2, $3
) RETURNING *;

-- name: CreateRepository :one
INSERT INTO repositories (
    owner_id, organization_id, name, description, is_private
) VALUES (
    $1, $2, $3, $4, $5
) RETURNING *;

-- name: FollowUser :exec
INSERT INTO followers (
    follower_id, following_id
) VALUES (
    $1, $2
);

-- ==========================================
-- PROJECT OLYMPUS: ENGINEERING KNOWLEDGE GRAPH
-- ==========================================

-- name: GetComponentUsageGraph :many
-- Retrieves the semantic usage of a component across all circuits and repositories
SELECT 
    c.id AS component_id,
    c.part_number, 
    c.manufacturer, 
    c.datasheet_url,
    circ.id AS circuit_id,
    circ.name AS circuit_name, 
    circ.version AS circuit_version,
    r.id AS repo_id,
    r.name AS repo_name
FROM components c
JOIN repositories r ON c.repository_id = r.id
JOIN circuits circ ON circ.repository_id = r.id
WHERE c.part_number = $1;

-- name: GetCircuitBOMGraph :many
-- Retrieves the entire hardware Bill of Materials graph for a specific circuit
SELECT 
    c.part_number,
    c.manufacturer,
    c.footprint,
    c.description
FROM circuits circ
JOIN repositories r ON circ.repository_id = r.id
JOIN components c ON c.repository_id = r.id
WHERE circ.id = $1;

-- name: UpdateComponentSupplyChain :exec
UPDATE components
SET
    lifecycle_status = $2,
    stock_quantity = $3,
    unit_price = $4,
    updated_at = CURRENT_TIMESTAMP
WHERE id = $1;

-- name: ListRepositories :many
SELECT * FROM repositories
ORDER BY created_at DESC;
