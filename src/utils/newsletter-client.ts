import { shake } from "@/utils/motion";

/**
 * Buttondown yêu cầu form POST thật (không dùng fetch) vì có thể cần CAPTCHA/sửa lỗi.
 * Nên: mở popup tới trang đăng ký, form post vào popup đó (target="popupwindow"),
 * và trang này chỉ hiện trạng thái cảm ơn/lỗi.
 */
export function initNewsletterForms() {
	document.querySelectorAll<HTMLElement>("[data-nl]").forEach((root) => {
		const form = root.querySelector<HTMLFormElement>("[data-nl-form]");
		const thanks = root.querySelector<HTMLElement>("[data-nl-thanks]");
		const error = root.querySelector<HTMLElement>("[data-nl-error]");
		const errorText = root.querySelector<HTMLElement>("[data-nl-error-text]");
		const input = form?.querySelector<HTMLInputElement>('input[type="email"]');
		if (!form || !thanks || !error || !errorText || !input) return;

		const show = (el: HTMLElement) => {
			el.classList.remove("hidden");
			el.classList.add("flex");
		};
		const hide = (el: HTMLElement) => {
			el.classList.add("hidden");
			el.classList.remove("flex");
		};
		const fail = (msg: string) => {
			errorText.textContent = msg;
			show(error);
			shake(input);
			input.focus();
		};

		form.addEventListener("submit", (e) => {
			hide(error);
			if (!form.getAttribute("action")) {
				e.preventDefault();
				fail("Form newsletter chưa được cấu hình. Bạn quay lại sau nhé!");
				return;
			}
			if (!input.checkValidity()) {
				e.preventDefault();
				fail("Email chưa hợp lệ, bạn kiểm tra lại giúp mình nhé.");
				return;
			}
			// popup trống để form POST vào (phải mở đồng bộ trong sự kiện submit)
			window.open(
				root.dataset.nlPage || "about:blank",
				"popupwindow",
				"scrollbars=yes,width=800,height=600",
			);
			form.classList.add("hidden");
			show(thanks);
			thanks.focus();
		});
	});
}
