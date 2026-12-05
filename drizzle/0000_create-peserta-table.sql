CREATE TYPE "public"."peserta_gender" AS ENUM('laki-laki', 'perempuan');--> statement-breakpoint
CREATE TYPE "public"."peserta_status" AS ENUM('mahasiswa', 'umum');--> statement-breakpoint
CREATE TABLE "peserta" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"gender" "peserta_gender" NOT NULL,
	"status" "peserta_status" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
