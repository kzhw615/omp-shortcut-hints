import type { ExtensionAPI, ExtensionContext } from "@oh-my-pi/pi-coding-agent";

const HINT_LINE =
	"Option+P 模型 · Shift+Tab 思考 · /resume 会话 · /new 新对话 · /hotkeys 全部";
const DIR_LINE =
	"目录：/add-dir <路径> 添加 · /remove-dir <路径> 移除 · 启动：omp --cwd <dir> 或 --add-dir <dir>";

export default function shortcutHints(pi: ExtensionAPI) {
	const install = (ctx: ExtensionContext) => {
		if (!ctx.hasUI || ctx.agent.kind === "sub") return;
		ctx.ui.setWidget("shortcut-hints", [HINT_LINE, DIR_LINE], { placement: "belowEditor" });
	};

	pi.on("session_start", (_event, ctx) => install(ctx));
	pi.on("session_switch", (_event, ctx) => install(ctx));
}
