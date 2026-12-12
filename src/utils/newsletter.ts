import { siteConfig } from "@/site.config";

const username = siteConfig.newsletter.buttondownUsername.trim();

/** URL action của form embed Buttondown, rỗng nếu chưa cấu hình username. */
export const newsletterAction = username
	? `https://buttondown.com/api/emails/embed-subscribe/${encodeURIComponent(username)}`
	: "";

/** Trang đăng ký công khai của newsletter (mở trong popup để hoàn tất CAPTCHA nếu cần). */
export const newsletterPage = username
	? `https://buttondown.com/${encodeURIComponent(username)}`
	: "";
