-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "RoleCode" AS ENUM ('ADMIN', 'RUTERO');

-- CreateEnum
CREATE TYPE "RouteAssignmentStatus" AS ENUM ('pendiente', 'en_proceso', 'completado');

-- CreateEnum
CREATE TYPE "FindingStatusCode" AS ENUM ('pendiente', 'en_seguimiento', 'atendido', 'cerrado');

-- CreateTable
CREATE TABLE "roles" (
    "id" UUID NOT NULL,
    "code" "RoleCode" NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL,
    "role_id" UUID NOT NULL,
    "full_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "document_number" TEXT,
    "phone" TEXT,
    "password_hash" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "zones" (
    "id" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "zones_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sectors" (
    "id" UUID NOT NULL,
    "zone_id" UUID,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sectors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "barrios" (
    "id" UUID NOT NULL,
    "sector_id" UUID NOT NULL,
    "zone_id" UUID,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "barrios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "inspection_types" (
    "id" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "inspection_types_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "finding_categories" (
    "id" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "finding_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "finding_statuses" (
    "id" UUID NOT NULL,
    "code" "FindingStatusCode" NOT NULL,
    "name" TEXT NOT NULL,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "is_terminal" BOOLEAN NOT NULL DEFAULT false,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "finding_statuses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "luminarias" (
    "id" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "sector_id" UUID NOT NULL,
    "zone_id" UUID,
    "barrio_id" UUID,
    "address" TEXT,
    "road_side" TEXT,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "technology" TEXT,
    "power_watts" INTEGER,
    "pole_height" DOUBLE PRECISION,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "is_coordinate_verified" BOOLEAN NOT NULL DEFAULT false,
    "metadata" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "luminarias_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "routes" (
    "id" UUID NOT NULL,
    "code" TEXT,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "sector_id" UUID NOT NULL,
    "zone_id" UUID,
    "created_by_id" UUID,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "routes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "route_luminarias" (
    "id" UUID NOT NULL,
    "route_id" UUID NOT NULL,
    "luminaria_id" UUID NOT NULL,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "route_luminarias_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "route_assignments" (
    "id" UUID NOT NULL,
    "route_id" UUID NOT NULL,
    "assignee_id" UUID NOT NULL,
    "assigned_by_id" UUID,
    "scheduled_date" DATE NOT NULL,
    "status" "RouteAssignmentStatus" NOT NULL DEFAULT 'pendiente',
    "started_at" TIMESTAMP(3),
    "completed_at" TIMESTAMP(3),
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "route_assignments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "inspections" (
    "id" UUID NOT NULL,
    "route_assignment_id" UUID NOT NULL,
    "luminaria_id" UUID NOT NULL,
    "inspector_id" UUID NOT NULL,
    "sector_id" UUID NOT NULL,
    "inspection_type_id" UUID,
    "finding_id" UUID,
    "sin_hallazgo" BOOLEAN NOT NULL DEFAULT true,
    "observations" TEXT,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "inspected_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "inspections_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "findings" (
    "id" UUID NOT NULL,
    "inspection_id" UUID NOT NULL,
    "luminaria_id" UUID NOT NULL,
    "route_assignment_id" UUID,
    "category_id" UUID NOT NULL,
    "status_id" UUID NOT NULL,
    "reported_by_id" UUID NOT NULL,
    "assigned_to_id" UUID,
    "location_description" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "closed_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "findings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "finding_followups" (
    "id" UUID NOT NULL,
    "finding_id" UUID NOT NULL,
    "author_id" UUID NOT NULL,
    "from_status_id" UUID,
    "to_status_id" UUID NOT NULL,
    "notes" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "finding_followups_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "photos" (
    "id" UUID NOT NULL,
    "inspection_id" UUID,
    "finding_followup_id" UUID,
    "uploaded_by_id" UUID NOT NULL,
    "url" TEXT NOT NULL,
    "mime_type" TEXT,
    "size_bytes" INTEGER,
    "caption" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "photos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "roles_code_key" ON "roles"("code");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_document_number_key" ON "users"("document_number");

-- CreateIndex
CREATE INDEX "users_role_id_idx" ON "users"("role_id");

-- CreateIndex
CREATE INDEX "users_is_active_idx" ON "users"("is_active");

-- CreateIndex
CREATE UNIQUE INDEX "zones_code_key" ON "zones"("code");

-- CreateIndex
CREATE UNIQUE INDEX "sectors_code_key" ON "sectors"("code");

-- CreateIndex
CREATE INDEX "sectors_zone_id_idx" ON "sectors"("zone_id");

-- CreateIndex
CREATE UNIQUE INDEX "barrios_code_key" ON "barrios"("code");

-- CreateIndex
CREATE INDEX "barrios_sector_id_idx" ON "barrios"("sector_id");

-- CreateIndex
CREATE INDEX "barrios_zone_id_idx" ON "barrios"("zone_id");

-- CreateIndex
CREATE UNIQUE INDEX "inspection_types_code_key" ON "inspection_types"("code");

-- CreateIndex
CREATE UNIQUE INDEX "finding_categories_code_key" ON "finding_categories"("code");

-- CreateIndex
CREATE UNIQUE INDEX "finding_statuses_code_key" ON "finding_statuses"("code");

-- CreateIndex
CREATE UNIQUE INDEX "luminarias_code_key" ON "luminarias"("code");

-- CreateIndex
CREATE INDEX "luminarias_sector_id_idx" ON "luminarias"("sector_id");

-- CreateIndex
CREATE INDEX "luminarias_zone_id_idx" ON "luminarias"("zone_id");

-- CreateIndex
CREATE INDEX "luminarias_barrio_id_idx" ON "luminarias"("barrio_id");

-- CreateIndex
CREATE INDEX "luminarias_is_active_idx" ON "luminarias"("is_active");

-- CreateIndex
CREATE UNIQUE INDEX "routes_code_key" ON "routes"("code");

-- CreateIndex
CREATE INDEX "routes_sector_id_idx" ON "routes"("sector_id");

-- CreateIndex
CREATE INDEX "routes_zone_id_idx" ON "routes"("zone_id");

-- CreateIndex
CREATE INDEX "routes_is_active_idx" ON "routes"("is_active");

-- CreateIndex
CREATE INDEX "route_luminarias_luminaria_id_idx" ON "route_luminarias"("luminaria_id");

-- CreateIndex
CREATE UNIQUE INDEX "route_luminarias_route_id_luminaria_id_key" ON "route_luminarias"("route_id", "luminaria_id");

-- CreateIndex
CREATE INDEX "route_assignments_route_id_idx" ON "route_assignments"("route_id");

-- CreateIndex
CREATE INDEX "route_assignments_assignee_id_status_idx" ON "route_assignments"("assignee_id", "status");

-- CreateIndex
CREATE INDEX "route_assignments_scheduled_date_idx" ON "route_assignments"("scheduled_date");

-- CreateIndex
CREATE INDEX "inspections_route_assignment_id_luminaria_id_idx" ON "inspections"("route_assignment_id", "luminaria_id");

-- CreateIndex
CREATE INDEX "inspections_luminaria_id_inspected_at_idx" ON "inspections"("luminaria_id", "inspected_at");

-- CreateIndex
CREATE INDEX "inspections_inspector_id_idx" ON "inspections"("inspector_id");

-- CreateIndex
CREATE INDEX "inspections_sector_id_inspected_at_idx" ON "inspections"("sector_id", "inspected_at");

-- CreateIndex
CREATE INDEX "inspections_finding_id_idx" ON "inspections"("finding_id");

-- CreateIndex
CREATE UNIQUE INDEX "findings_inspection_id_key" ON "findings"("inspection_id");

-- CreateIndex
CREATE INDEX "findings_luminaria_id_idx" ON "findings"("luminaria_id");

-- CreateIndex
CREATE INDEX "findings_route_assignment_id_idx" ON "findings"("route_assignment_id");

-- CreateIndex
CREATE INDEX "findings_category_id_idx" ON "findings"("category_id");

-- CreateIndex
CREATE INDEX "findings_status_id_idx" ON "findings"("status_id");

-- CreateIndex
CREATE INDEX "findings_assigned_to_id_idx" ON "findings"("assigned_to_id");

-- CreateIndex
CREATE INDEX "findings_created_at_idx" ON "findings"("created_at");

-- CreateIndex
CREATE INDEX "finding_followups_finding_id_created_at_idx" ON "finding_followups"("finding_id", "created_at");

-- CreateIndex
CREATE INDEX "finding_followups_author_id_idx" ON "finding_followups"("author_id");

-- CreateIndex
CREATE INDEX "photos_inspection_id_idx" ON "photos"("inspection_id");

-- CreateIndex
CREATE INDEX "photos_finding_followup_id_idx" ON "photos"("finding_followup_id");

-- CreateIndex
CREATE INDEX "photos_uploaded_by_id_idx" ON "photos"("uploaded_by_id");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sectors" ADD CONSTRAINT "sectors_zone_id_fkey" FOREIGN KEY ("zone_id") REFERENCES "zones"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "barrios" ADD CONSTRAINT "barrios_sector_id_fkey" FOREIGN KEY ("sector_id") REFERENCES "sectors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "barrios" ADD CONSTRAINT "barrios_zone_id_fkey" FOREIGN KEY ("zone_id") REFERENCES "zones"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "luminarias" ADD CONSTRAINT "luminarias_sector_id_fkey" FOREIGN KEY ("sector_id") REFERENCES "sectors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "luminarias" ADD CONSTRAINT "luminarias_zone_id_fkey" FOREIGN KEY ("zone_id") REFERENCES "zones"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "luminarias" ADD CONSTRAINT "luminarias_barrio_id_fkey" FOREIGN KEY ("barrio_id") REFERENCES "barrios"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "routes" ADD CONSTRAINT "routes_sector_id_fkey" FOREIGN KEY ("sector_id") REFERENCES "sectors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "routes" ADD CONSTRAINT "routes_zone_id_fkey" FOREIGN KEY ("zone_id") REFERENCES "zones"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "routes" ADD CONSTRAINT "routes_created_by_id_fkey" FOREIGN KEY ("created_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "route_luminarias" ADD CONSTRAINT "route_luminarias_route_id_fkey" FOREIGN KEY ("route_id") REFERENCES "routes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "route_luminarias" ADD CONSTRAINT "route_luminarias_luminaria_id_fkey" FOREIGN KEY ("luminaria_id") REFERENCES "luminarias"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "route_assignments" ADD CONSTRAINT "route_assignments_route_id_fkey" FOREIGN KEY ("route_id") REFERENCES "routes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "route_assignments" ADD CONSTRAINT "route_assignments_assignee_id_fkey" FOREIGN KEY ("assignee_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "route_assignments" ADD CONSTRAINT "route_assignments_assigned_by_id_fkey" FOREIGN KEY ("assigned_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspections" ADD CONSTRAINT "inspections_route_assignment_id_fkey" FOREIGN KEY ("route_assignment_id") REFERENCES "route_assignments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspections" ADD CONSTRAINT "inspections_luminaria_id_fkey" FOREIGN KEY ("luminaria_id") REFERENCES "luminarias"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspections" ADD CONSTRAINT "inspections_inspector_id_fkey" FOREIGN KEY ("inspector_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspections" ADD CONSTRAINT "inspections_sector_id_fkey" FOREIGN KEY ("sector_id") REFERENCES "sectors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspections" ADD CONSTRAINT "inspections_inspection_type_id_fkey" FOREIGN KEY ("inspection_type_id") REFERENCES "inspection_types"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "inspections" ADD CONSTRAINT "inspections_finding_id_fkey" FOREIGN KEY ("finding_id") REFERENCES "findings"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "findings" ADD CONSTRAINT "findings_inspection_id_fkey" FOREIGN KEY ("inspection_id") REFERENCES "inspections"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "findings" ADD CONSTRAINT "findings_luminaria_id_fkey" FOREIGN KEY ("luminaria_id") REFERENCES "luminarias"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "findings" ADD CONSTRAINT "findings_route_assignment_id_fkey" FOREIGN KEY ("route_assignment_id") REFERENCES "route_assignments"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "findings" ADD CONSTRAINT "findings_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "finding_categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "findings" ADD CONSTRAINT "findings_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "finding_statuses"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "findings" ADD CONSTRAINT "findings_reported_by_id_fkey" FOREIGN KEY ("reported_by_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "findings" ADD CONSTRAINT "findings_assigned_to_id_fkey" FOREIGN KEY ("assigned_to_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "finding_followups" ADD CONSTRAINT "finding_followups_finding_id_fkey" FOREIGN KEY ("finding_id") REFERENCES "findings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "finding_followups" ADD CONSTRAINT "finding_followups_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "finding_followups" ADD CONSTRAINT "finding_followups_from_status_id_fkey" FOREIGN KEY ("from_status_id") REFERENCES "finding_statuses"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "finding_followups" ADD CONSTRAINT "finding_followups_to_status_id_fkey" FOREIGN KEY ("to_status_id") REFERENCES "finding_statuses"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "photos" ADD CONSTRAINT "photos_inspection_id_fkey" FOREIGN KEY ("inspection_id") REFERENCES "inspections"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "photos" ADD CONSTRAINT "photos_finding_followup_id_fkey" FOREIGN KEY ("finding_followup_id") REFERENCES "finding_followups"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "photos" ADD CONSTRAINT "photos_uploaded_by_id_fkey" FOREIGN KEY ("uploaded_by_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

