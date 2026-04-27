import { promises as fs } from "fs";
import path from "path";
import { prisma } from "@/lib/prisma";
import { demoStore } from "@/lib/store";
import { UploadedReportRecord } from "@/lib/types";

export async function listReports(userId: string) {
  if (prisma) {
    const reports = await prisma.uploadedReport.findMany({
      where: { userId },
      orderBy: { uploadedAt: "desc" }
    });
    return reports.map((item) => ({ ...item, uploadedAt: item.uploadedAt.toISOString() }));
  }

  return demoStore.reports
    .filter((item) => item.userId === userId)
    .sort((a, b) => +new Date(b.uploadedAt) - +new Date(a.uploadedAt));
}

export async function uploadReport(userId: string, file: File): Promise<UploadedReportRecord> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  const safeName = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
  await fs.writeFile(path.join(dir, safeName), buffer);

  const payload = {
    userId,
    fileName: file.name,
    fileType: file.type || "application/octet-stream",
    fileUrl: `/uploads/${safeName}`
  };

  if (prisma) {
    const report = await prisma.uploadedReport.create({ data: payload });
    return { ...report, uploadedAt: report.uploadedAt.toISOString() };
  }

  const record: UploadedReportRecord = {
    id: `report-${crypto.randomUUID()}`,
    uploadedAt: new Date().toISOString(),
    ...payload
  };
  demoStore.reports.unshift(record);
  return record;
}
