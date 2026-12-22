import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_projects_project_type" ADD VALUE 'hobby' BEFORE 'client-work';
  ALTER TYPE "public"."enum__projects_v_version_project_type" ADD VALUE 'hobby' BEFORE 'client-work';
  ALTER TABLE "projects_tech_stack" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_projects_tech_stack";
  CREATE TYPE "public"."enum_projects_tech_stack" AS ENUM('react', 'html', 'css', 'tailwind', 'payload', 'javascript', 'typescript', 'mongodb', 'mysql', 'postgres', 'docker', 'svelte', 'vue', 'vite', 'react-native', 'editing', 'filming', 'drone-flying', 'team-management');
  ALTER TABLE "projects_tech_stack" ALTER COLUMN "value" SET DATA TYPE "public"."enum_projects_tech_stack" USING "value"::"public"."enum_projects_tech_stack";
  ALTER TABLE "_projects_v_version_tech_stack" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum__projects_v_version_tech_stack";
  CREATE TYPE "public"."enum__projects_v_version_tech_stack" AS ENUM('react', 'html', 'css', 'tailwind', 'payload', 'javascript', 'typescript', 'mongodb', 'mysql', 'postgres', 'docker', 'svelte', 'vue', 'vite', 'react-native', 'editing', 'filming', 'drone-flying', 'team-management');
  ALTER TABLE "_projects_v_version_tech_stack" ALTER COLUMN "value" SET DATA TYPE "public"."enum__projects_v_version_tech_stack" USING "value"::"public"."enum__projects_v_version_tech_stack";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects_project_type" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_projects_project_type";
  CREATE TYPE "public"."enum_projects_project_type" AS ENUM('web-app', 'website', 'mobile-app', 'school', 'client-work', 'video-production', 'freelance');
  ALTER TABLE "projects_project_type" ALTER COLUMN "value" SET DATA TYPE "public"."enum_projects_project_type" USING "value"::"public"."enum_projects_project_type";
  ALTER TABLE "projects_tech_stack" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_projects_tech_stack";
  CREATE TYPE "public"."enum_projects_tech_stack" AS ENUM('react', 'javascript', 'typescript', 'ongodb', 'mysql', 'postgres', 'docker', 'svelte', 'vue', 'vite', 'react-native', 'editing', 'filming', 'drone-flying', 'team-managment');
  ALTER TABLE "projects_tech_stack" ALTER COLUMN "value" SET DATA TYPE "public"."enum_projects_tech_stack" USING "value"::"public"."enum_projects_tech_stack";
  ALTER TABLE "_projects_v_version_project_type" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum__projects_v_version_project_type";
  CREATE TYPE "public"."enum__projects_v_version_project_type" AS ENUM('web-app', 'website', 'mobile-app', 'school', 'client-work', 'video-production', 'freelance');
  ALTER TABLE "_projects_v_version_project_type" ALTER COLUMN "value" SET DATA TYPE "public"."enum__projects_v_version_project_type" USING "value"::"public"."enum__projects_v_version_project_type";
  ALTER TABLE "_projects_v_version_tech_stack" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum__projects_v_version_tech_stack";
  CREATE TYPE "public"."enum__projects_v_version_tech_stack" AS ENUM('react', 'javascript', 'typescript', 'ongodb', 'mysql', 'postgres', 'docker', 'svelte', 'vue', 'vite', 'react-native', 'editing', 'filming', 'drone-flying', 'team-managment');
  ALTER TABLE "_projects_v_version_tech_stack" ALTER COLUMN "value" SET DATA TYPE "public"."enum__projects_v_version_tech_stack" USING "value"::"public"."enum__projects_v_version_tech_stack";`)
}
