import jobs from "./career.json";

type CareerJob = (typeof jobs)[number];

export function careerJob(id: string): CareerJob {
  const job = jobs.find((item) => item.id === id);
  if (!job) throw new Error(`Missing career entry: ${id}`);
  return job;
}

const months: Record<string, [string, string]> = {
  Jan: ["January", "Enero"], Feb: ["February", "Febrero"], Mar: ["March", "Marzo"],
  Apr: ["April", "Abril"], May: ["May", "Mayo"], Jun: ["June", "Junio"],
  Jul: ["July", "Julio"], Aug: ["August", "Agosto"], Sep: ["September", "Septiembre"],
  Oct: ["October", "Octubre"], Nov: ["November", "Noviembre"], Dec: ["December", "Diciembre"],
};

function formatDate(value: string, locale: "en" | "es"): string {
  if (value === "Present") return locale === "es" ? "Actualidad" : "Present";
  const [month, year] = value.split(" ");
  if (!months[month] || !year) throw new Error(`Invalid career date: ${value}`);
  return `${months[month][locale === "es" ? 1 : 0]} ${year}`;
}

export function careerPeriod(id: string, locale: "en" | "es", separator = " – "): string {
  const job = careerJob(id);
  return `${formatDate(job.start, locale)}${separator}${formatDate(job.end, locale)}`;
}

export function careerLocation(id: string, locale: "en" | "es"): string {
  const where = careerJob(id).where;
  return locale === "es" ? where.replace("Remote", "Remoto").replace("contract", "contrato").replace("part-time", "medio tiempo").replace("Peru", "Perú") : where;
}
