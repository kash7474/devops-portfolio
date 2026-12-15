import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.project.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.certification.deleteMany();

  await prisma.project.createMany({
    data: [
      { title: "CI/CD Pipeline", summary: "GitHub Actions pipeline that tests, builds and ships a Docker image.", tags: ["CI/CD", "Docker"], repoUrl: "https://github.com/", featured: true },
      { title: "Kubernetes Cluster on AWS", summary: "Containerised app deployed on EKS with rolling updates.", tags: ["Kubernetes", "AWS"], repoUrl: "https://github.com/" },
      { title: "Infrastructure as Code", summary: "VPC, EC2 and S3 provisioned with Terraform.", tags: ["Terraform", "AWS"], repoUrl: "https://github.com/" },
    ],
  });
  await prisma.skill.createMany({
    data: [
      { name: "Docker", category: "Containers", level: 60 },
      { name: "Kubernetes", category: "Containers", level: 40 },
      { name: "AWS", category: "Cloud", level: 50 },
      { name: "GitHub Actions", category: "CI/CD", level: 55 },
      { name: "Linux", category: "Fundamentals", level: 65 },
    ],
  });
  await prisma.certification.createMany({
    data: [{ name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", issuedAt: new Date("2026-06-01") }],
  });
}

main().finally(() => prisma.$disconnect());
