/**
 * Projects shown on /projects/ and counted on the home page.
 * Add a new object to the array to publish another project.
 */

import type { ImageMetadata } from "astro";
import adkAiTools from "@/assets/projects/ai-disk-keeper/ai-tools.webp";
import adkPreview from "@/assets/projects/ai-disk-keeper/cleanup-preview.webp";
import adkOverview from "@/assets/projects/ai-disk-keeper/overview.webp";
import vkAbout from "@/assets/projects/viskey/linux-about.webp";
import vkGeneralDark from "@/assets/projects/viskey/linux-general-dark.webp";
import vkGeneralLight from "@/assets/projects/viskey/linux-general-light.webp";
import vkMacros from "@/assets/projects/viskey/linux-macros.webp";
import drawDark from "@/assets/projects/vulnguard/asset-drawer-dark.webp";
import drawLight from "@/assets/projects/vulnguard/asset-drawer-light.webp";
import invDark from "@/assets/projects/vulnguard/asset-inventory-dark.webp";
import invLight from "@/assets/projects/vulnguard/asset-inventory-light.webp";
import conDark from "@/assets/projects/vulnguard/connector-list-dark.webp";
import conLight from "@/assets/projects/vulnguard/connector-list-light.webp";
import riskDark from "@/assets/projects/vulnguard/dashboard-risk-dark.webp";
import riskLight from "@/assets/projects/vulnguard/dashboard-risk-light.webp";
import login from "@/assets/projects/vulnguard/login.webp";

export interface ProjectScreenshot {
	/** Dark-theme image (also the fallback) */
	src: ImageMetadata;
	/** Light-theme variant, if one exists */
	light?: ImageMetadata;
	alt: string;
	caption: string;
}

/** Lifecycle stage: drives the status colour in the terminal hero and the status dot */
export type ProjectStage = "soon" | "dev" | "beta" | "stable";

export interface ProjectFeature {
	/** Iconify name, e.g. "tabler:scan" */
	icon: string;
	text: string;
}

/** Extra store / download link shown next to the GitHub button */
export interface ProjectLink {
	label: string;
	href: string;
	/** Iconify name, e.g. "mdi:microsoft-windows" */
	icon: string;
}

export interface Project {
	/** URL fragment on /projects/ (#slug) and the folder name shown in the terminal */
	slug: string;
	name: string;
	tagline: string;
	/** 2–3 sentences */
	description: string;
	features: ProjectFeature[];
	stack: string[];
	/** Human label, e.g. "Sắp ra mắt" */
	status: string;
	stage: ProjectStage;
	/** Short platform label for the terminal / chips, e.g. "macOS 14+" */
	platform: string;
	/** Operating systems it runs on natively (counted in the stats strip) */
	os: string[];
	github: string;
	/** Optional store / download buttons rendered after "Xem trên GitHub" */
	links?: ProjectLink[];
	tags: string[];
	/** Optional logo path under /public (e.g. /images/projects/x.svg) */
	logo?: string;
	/** Optional brand gradient (135deg) used for accents */
	brand?: { from: string; to: string };
	/** Optional wordmark split: [plain part, gradient part] */
	wordmark?: [string, string];
	/** Optional gallery; the first item is the large hero image */
	screenshots?: ProjectScreenshot[];
	/** "contain" letterboxes screenshots that are not 16:10 instead of cropping them */
	shotFit?: "contain";
}

export const projects: Project[] = [
	{
		description:
			"AI Disk Keeper là app desktop tìm, giải thích và dọn an toàn phần ổ đĩa mà các công cụ AI coding chiếm dụng. Mặc định nó chỉ đọc khi quét, và gắn cho mỗi mục một mức An toàn / Cần xem / Giữ lại kèm lý do dễ hiểu. App chạy offline, không có telemetry. App đã phát hành: bản macOS 14+ tải trên GitHub Releases, bản Windows có trên Microsoft Store.",
		features: [
			{
				icon: "tabler:scan",
				text: "Quét dữ liệu của Claude Code, Cursor, Codex, Gemini, Copilot, Windsurf… (~/.claude, ~/.cursor, ~/.codex…)",
			},
			{
				icon: "tabler:git-branch",
				text: "Phân loại worktree theo trạng thái git, tìm node_modules, .venv, target/, DerivedData theo từng worktree",
			},
			{
				icon: "tabler:cpu",
				text: "Rà model local (Ollama, LM Studio, Hugging Face) theo từng model, cùng dữ liệu Docker",
			},
			{
				icon: "tabler:eye",
				text: "Xem trước (dry-run), mặc định chuyển vào Thùng rác và ghi nhật ký thao tác",
			},
			{ icon: "tabler:lock", text: "Không đụng tới file credential, đăng nhập hay cấu hình" },
		],
		brand: { from: "#0B847B", to: "#B4615A" },
		github: "https://github.com/datntpro/ai-disk-keeper",
		links: [
			{
				href: "https://apps.microsoft.com/detail/9nw871pkntkm",
				icon: "mdi:microsoft-windows",
				label: "Tải trên Microsoft Store",
			},
		],
		logo: "/images/projects/ai-disk-keeper.svg",
		name: "AI Disk Keeper",
		os: ["macOS", "Windows"],
		platform: "macOS 14+ · Windows",
		slug: "ai-disk-keeper",
		stage: "stable",
		stack: ["Swift", "SwiftUI", "macOS 14+"],
		wordmark: ["AI Disk ", "Keeper"],
		screenshots: [
			{
				alt: "Màn hình Overview của AI Disk Keeper: dung lượng dọn được an toàn và phần cần xem lại",
				caption: "Tổng quan",
				src: adkOverview,
			},
			{
				alt: "Màn hình AI Tools: dung lượng theo từng công cụ và dự án, kèm danh sách mục đã quét",
				caption: "Dữ liệu AI tools",
				src: adkAiTools,
			},
			{
				alt: "Hộp thoại xem trước (dry-run) trước khi chuyển các mục vào Thùng rác",
				caption: "Xem trước khi dọn",
				src: adkPreview,
			},
		],
		status: "Đã phát hành",
		tagline: "Dọn ổ đĩa cho máy chạy AI coding, biết rõ mình đang xoá gì.",
		tags: ["macos", "swiftui", "ai-coding", "disk-cleanup"],
	},
	{
		description:
			"VulnGuard là bộ quét lỗ hổng tự host, chạy ngay trên máy của bạn. Nó chạy song song 9 công cụ bảo mật, gộp các finding trùng nhau giữa các tool và dùng AI viết báo cáo phân tích bằng tiếng Việt, để biết lỗi nằm ở đâu và vì sao nó đáng lo. Ở chế độ local-only, dữ liệu quét không rời khỏi máy.",
		features: [
			{
				icon: "tabler:stack-2",
				text: "Chạy song song SAST, SCA, IaC, container và secrets (Semgrep, Trivy, Checkov, Grype, Gitleaks…)",
			},
			{
				icon: "tabler:git-merge",
				text: "Gộp finding trùng giữa các công cụ, giảm false positive nhờ AI (Ollama local hoặc Claude API)",
			},
			{ icon: "tabler:world", text: "Quét web bằng Nuclei trên các URL do Katana crawl" },
			{
				icon: "tabler:activity",
				text: "Dashboard rủi ro, đăng nhập và phân quyền ADMIN / ANALYST / VIEWER",
			},
			{ icon: "tabler:file-text", text: "Xuất báo cáo PDF tiếng Việt, Markdown và JSON" },
		],
		brand: { from: "#5B5BF7", to: "#2DD4E8" },
		github: "https://github.com/datntpro/VulnGuard",
		logo: "/images/projects/vulnguard.svg",
		name: "VulnGuard",
		os: [],
		platform: "Self-host · Docker",
		slug: "vulnguard",
		stage: "dev",
		stack: ["Python", "FastAPI", "Docker", "Ollama", "Semgrep", "Trivy", "Nuclei"],
		wordmark: ["Vuln", "Guard"],
		screenshots: [
			{
				alt: "Dashboard rủi ro của VulnGuard: điểm rủi ro tổng thể và số phát hiện theo từng nguồn quét",
				caption: "Dashboard rủi ro",
				light: riskLight,
				src: riskDark,
			},
			{
				alt: "Màn hình Asset Inventory liệt kê tài sản cùng mức độ rủi ro của từng tài sản",
				caption: "Asset Inventory",
				light: invLight,
				src: invDark,
			},
			{
				alt: "Danh sách các kết nối XDR và NAC mà VulnGuard đồng bộ dữ liệu tài sản",
				caption: "Kết nối XDR / NAC",
				light: conLight,
				src: conDark,
			},
			{
				alt: "Ngăn chi tiết một tài sản (asset drawer) với các phát hiện liên quan",
				caption: "Chi tiết tài sản",
				light: drawLight,
				src: drawDark,
			},
			{
				alt: "Màn hình đăng nhập VulnGuard",
				caption: "Đăng nhập",
				src: login,
			},
		],
		status: "Đang phát triển",
		tagline: "Bộ quét lỗ hổng tự host, giải thích rõ lỗi nằm ở đâu.",
		tags: ["devsecops", "sast", "sca", "security-scanner"],
	},
	{
		description:
			"VisKey là bộ gõ tiếng Việt mã nguồn mở (giấy phép MIT) cho macOS 11+, Linux (IBus) và Windows 10/11. Nội dung gõ và cấu hình nằm lại trên máy bạn, không có telemetry. Kết nối mạng duy nhất là kiểm tra bản cập nhật trên GitHub, và có thể tắt.",
		features: [
			{
				icon: "tabler:keyboard",
				text: "Telex và VNI, đặt dấu tự do, chọn kiểu cũ (hòa) hoặc kiểu mới (hoà)",
			},
			{
				icon: "tabler:text-spellcheck",
				text: "Kiểm tra âm vị và tự khôi phục từ tiếng Anh (window, software…)",
			},
			{ icon: "tabler:cursor-text", text: "Gõ không gạch chân" },
			{ icon: "tabler:bolt", text: "Gõ tắt giữ kiểu chữ hoa, nhập và xuất được danh sách" },
			{ icon: "tabler:apps", text: "Ghi nhớ chế độ VI/EN theo từng ứng dụng (macOS, Windows)" },
		],
		brand: { from: "#3044D6", to: "#14B89A" },
		github: "https://github.com/1vision-work/VisKey",
		logo: "/images/projects/viskey.svg",
		name: "VisKey",
		os: ["macOS", "Linux", "Windows"],
		platform: "macOS · Linux · Windows",
		slug: "viskey",
		stage: "beta",
		stack: ["C++17", "Python", "Cocoa", "Win32 / Direct2D", "IBus", "GTK4"],
		wordmark: ["Vis", "Key"],
		shotFit: "contain",
		screenshots: [
			{
				alt: "Bảng điều khiển VisKey trên Linux, tab Chung: kiểu gõ, vị trí đặt dấu và cách hiển thị khi gõ",
				caption: "Cài đặt chung (Linux)",
				light: vkGeneralLight,
				src: vkGeneralDark,
			},
			{
				alt: "Bảng điều khiển VisKey trên Linux, tab Gõ tắt: thêm, lọc, nhập và xuất cụm từ",
				caption: "Gõ tắt (Linux)",
				src: vkMacros,
			},
			{
				alt: "Bảng điều khiển VisKey trên Linux, tab Giới thiệu với thông báo có bản cập nhật",
				caption: "Giới thiệu (Linux)",
				src: vkAbout,
			},
		],
		status: "Beta",
		tagline: "Bộ gõ tiếng Việt Telex/VNI cho macOS, Linux và Windows.",
		tags: ["vietnamese-ime", "telex", "vni", "open-source"],
	},
];
