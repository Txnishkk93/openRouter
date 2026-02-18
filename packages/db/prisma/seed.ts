import { PrismaClient} from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  const company = await prisma.company.create({
    data: {
      name: "OpenAI",
    },
  })

  const provider = await prisma.provider.create({
    data: {
      name: "OpenAI",
      companyId: company.id,
    },
  })

  const model = await prisma.model.create({
    data: {
      name: "gpt-4o",
    },
  })

  await prisma.modelProviderMapping.create({
    data: {
      modelId: model.id,
      providerId: provider.id,
      inputCost: 5,     
      outputCost: 15,
    },
  })

  const user = await prisma.user.create({
    data: {
      email: "test@openrouter.dev",
      credits: 100_000,
    },
  })

  await prisma.apiKey.create({
    data: {
      key: "test_api_key_123",
      userId: user.id,
    },
  })

  console.log("Database seeded successfully")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
