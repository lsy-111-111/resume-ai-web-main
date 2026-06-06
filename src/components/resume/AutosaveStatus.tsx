import { cn } from "@/lib/utils";

export type AutosaveState = "loading" | "saved" | "saving" | "error";

const labels: Record<AutosaveState, string> = {
  loading: "正在读取本地草稿",
  saving: "正在保存到本地",
  saved: "已保存到本地草稿",
  error: "本地保存失败，可继续编辑后重试"
};

export function AutosaveStatus({ status }: { status: AutosaveState }) {
  return (
    <p
      className={cn(
        "rounded-full px-3 py-1 text-xs font-semibold",
        status === "error" ? "bg-red-50 text-red-700" : "bg-mint-50 text-mint-700"
      )}
    >
      {labels[status]}
    </p>
  );
}
