import type { Locale } from "@/utils/i18n";

export function formatDate(date: string, includeRelative = false, locale: Locale = "en") {
  const currentDate = new Date();

  if (!date.includes("T")) {
    date = `${date}T00:00:00`;
  }

  const targetDate = new Date(date);
  const timeDifference = currentDate.getTime() - targetDate.getTime();
  const daysAgo = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
  const hoursAgo = Math.floor(timeDifference / (1000 * 60 * 60));
  const minutesAgo = Math.floor(timeDifference / (1000 * 60));

  const isThai = locale === "th";
  let formattedDate = "";

  if (daysAgo >= 365) {
    const years = Math.floor(daysAgo / 365);
    formattedDate = isThai ? `${years} ปีที่แล้ว` : `${years}y ago`;
  } else if (daysAgo >= 30) {
    const months = Math.floor(daysAgo / 30);
    formattedDate = isThai ? `${months} เดือนที่แล้ว` : `${months}mo ago`;
  } else if (daysAgo > 0) {
    formattedDate = isThai ? `${daysAgo} วันที่แล้ว` : `${daysAgo}d ago`;
  } else if (hoursAgo > 0) {
    formattedDate = isThai ? `${hoursAgo} ชม.ที่แล้ว` : `${hoursAgo}h ago`;
  } else if (minutesAgo > 0) {
    formattedDate = isThai ? `${minutesAgo} นาทีที่แล้ว` : `${minutesAgo}m ago`;
  } else {
    formattedDate = isThai ? "เมื่อสักครู่" : "just now";
  }

  const fullDate = targetDate.toLocaleString(isThai ? "th-TH" : "en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  if (!includeRelative) {
    return fullDate;
  }

  return `${fullDate} (${formattedDate})`;
}
