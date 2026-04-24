import { PrismaClient } from '@prisma/client';
// Using plain text passwords for demo as requested
const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  const student = await prisma.user.upsert({
    where: { email: 'student@tattva.ai' },
    update: {},
    create: {
      email: 'student@tattva.ai',
      name: 'Ananya Sharma',
      password: 'demo123', // plain text for demo
      role: 'student',
      grade: '8th Grade',
      school: 'Delhi Public School',
      streak: 7,
      subjectProgress: {
        create: [
          { subjectName: 'Mathematics', topicName: 'Algebra', progress: 65 },
          { subjectName: 'Science', topicName: 'Physics', progress: 40 },
          { subjectName: 'English', topicName: 'Grammar', progress: 80 },
          { subjectName: 'History', topicName: 'Ancient India', progress: 30 },
          { subjectName: 'Geography', topicName: 'Maps', progress: 55 },
          { subjectName: 'Computer Science', topicName: 'Programming', progress: 70 },
        ]
      }
    },
  });

  const teacher = await prisma.user.upsert({
    where: { email: 'teacher@tattva.ai' },
    update: {},
    create: {
      email: 'teacher@tattva.ai',
      name: 'Mr. Rajesh Kumar',
      password: 'demo123', // plain text for demo
      role: 'teacher',
    },
  });

  const parent = await prisma.user.upsert({
    where: { email: 'parent@tattva.ai' },
    update: {},
    create: {
      email: 'parent@tattva.ai',
      name: 'Mrs. Priya Sharma',
      password: 'demo123', // plain text for demo
      role: 'parent',
    },
  });

  const assignment1 = await prisma.assignment.create({
    data: {
      title: 'Algebra Worksheet',
      subject: 'Mathematics',
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      userAssignments: {
        create: {
          userId: student.id,
          status: 'pending'
        }
      }
    }
  });

  const assignment2 = await prisma.assignment.create({
    data: {
      title: 'Physics Lab Report',
      subject: 'Science',
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      userAssignments: {
        create: {
          userId: student.id,
          status: 'submitted',
          submittedAt: new Date()
        }
      }
    }
  });

  const assignment3 = await prisma.assignment.create({
    data: {
      title: 'Essay on Independence',
      subject: 'History',
      dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      userAssignments: {
        create: {
          userId: student.id,
          status: 'graded',
          score: 85,
          feedback: 'Great points, but focus more on structure.',
          submittedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
        }
      }
    }
  });

  const assignment4 = await prisma.assignment.create({
    data: {
      title: 'Grammar Quiz',
      subject: 'English',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      userAssignments: {
        create: {
          userId: student.id,
          status: 'pending'
        }
      }
    }
  });

  console.log('Seed completed successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
