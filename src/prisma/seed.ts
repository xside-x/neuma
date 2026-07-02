import { PrismaClient, TaskStatus, TaskPriority } from "@/lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const db = new PrismaClient({
  adapter,
});

async function main() {
  const user = await db.user.upsert({
    where: { email: "aakngrv@mail.ru" },
    update: {},
    create: {
      email: "aakngrv@mail.ru",
      name: "God",
    },
  });

  const project = await db.project.create({
    data: {
      name: "Запуск продукта",
      color: "#6366f1",
      ownerId: user.id,
    },
  });

  await db.task.createMany({
    data: [
      {
        title: "Настроить CI/CD",
        status: TaskStatus.DONE,
        priority: TaskPriority.MEDIUM,
        projectId: project.id,
        assigneeId: user.id,
      },
      {
        title: "Спроектировать схему базы данных",
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.HIGH,
        projectId: project.id,
        assigneeId: user.id,
      },
      {
        title: "Написать раздел с ценами на лендинге",
        status: TaskStatus.TODO,
        priority: TaskPriority.LOW,
        projectId: project.id,
        assigneeId: user.id,
      },
    ],
  });

  console.log("База данных заполнена демо-данными");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
