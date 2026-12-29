import type { CSSProperties, ReactNode } from "react";
import { i18n } from "@lingui/core";
import { t } from "@lingui/core/macro";
import { Link } from "@tanstack/react-router";
import { cn } from "@reactive-resume/utils/style";
import { SCENE } from "./scroll";
import { LanguageDoorway, type LanguagePickerProps } from "./sections";
import { labelClass } from "./ui";
import { BRAND, BrandSeal } from "@/components/brand";
import { useTheme } from "@/features/theme/provider";

const licenseUrl = `${BRAND.upstreamUrl}/blob/main/LICENSE`;
// On touch, each link is a 44px row; the column gap closes so the columns don't grow.
const linkClass =
	"text-ink transition-colors hover:text-accent-text pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center";

type FooterLink =
	| { label: string; href: string }
	| { label: string; to: "/ats-checker" | "/auth/login" | "/auth/register" | "/resume-templates" };

/** 杨记简历自己的页脚导航：产品、杨的作品矩阵、关于、开源致谢（MIT 署名保留给上游）。 */
const getColumns = (story: boolean): { id: string; title: string; links: FooterLink[] }[] => [
	{
		id: "product",
		title: "产品",
		links: [
			{ label: "简历模板", to: "/resume-templates" },
			{ label: "产品特性", href: story ? "#write" : "/#write" },
			{ label: "ATS 体检", to: "/ats-checker" },
			{ label: "开始制作", to: "/auth/register" },
			{ label: "登录", to: "/auth/login" },
		],
	},
	{
		id: "works",
		title: "杨的工作台",
		links: [
			{ label: "面试靶场", href: BRAND.siteUrl },
			{ label: "简历杀毒", href: `${BRAND.siteUrl}/resume` },
			{ label: "模拟面试", href: `${BRAND.siteUrl}/drill` },
			{ label: "学习教程", href: `${BRAND.siteUrl}/lessons` },
			{ label: "AI 设计作品", href: `${BRAND.siteUrl}/design` },
		],
	},
	{
		id: "about",
		title: "认识杨记",
		links: [
			{ label: "站长的主站", href: BRAND.siteUrl },
			{ label: "怎么玩转靶场", href: `${BRAND.siteUrl}/how` },
			{ label: "锦绣羊的来历", href: `${BRAND.siteUrl}/how#who` },
		],
	},
	{
		id: "thanks",
		title: "开源致谢",
		links: [
			{ label: "Reactive Resume 上游", href: BRAND.upstreamUrl },
			{ label: "本站定制源码", href: BRAND.sourceUrl },
			{ label: "MIT 许可证", href: licenseUrl },
			{ label: "自托管文档", href: "https://docs.rxresu.me/self-hosting/docker" },
		],
	},
];

function FooterLinkItem({ link }: { link: FooterLink }): ReactNode {
	if ("to" in link) {
		return (
			<Link to={link.to} className={linkClass}>
				{link.label}
			</Link>
		);
	}
	return (
		<a
			href={link.href}
			className={linkClass}
			{...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
		>
			{link.label}
		</a>
	);
}

/**
 * 13 Footer: 杨记简历的落款——锦绣羊图标、字标、朱印与三栏个人导航，最后接上故事结尾的书桌。
 * Its objects lead back into the page (the resume to Write, the glasses to Check, the letters to Share, the calendar to Prepare, the window to Remember), and its lamp switches the theme.
 */
export function LandingFooter({ languagePicker }: LanguagePickerProps) {
	const story = !languagePicker;

	return (
		<footer
			data-scene={SCENE.footer}
			className={cn("relative overflow-hidden border-t border-line", !story && "pb-12")}
		>
			<div className="relative z-1 mx-auto grid max-w-[1440px] gap-x-12 gap-y-14 px-(--gutter) pt-20 min-[1000px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
				<div className="flex min-w-0 flex-col items-start gap-4">
					<div className="flex items-center gap-4">
						<img
							loading="lazy"
							src="/logo/light.svg"
							alt={`${BRAND.cn} 中国传统锦绣羊图标`}
							width={96}
							height={96}
							className="size-[96px] rounded-[22px] shadow-e2 ring-1 ring-black/5 dark:hidden"
						/>
						<img
							loading="lazy"
							src="/logo/dark.svg"
							alt=""
							width={96}
							height={96}
							className="hidden size-[96px] rounded-[22px] shadow-e2 ring-1 ring-white/10 dark:block"
						/>
						<div className="flex flex-col gap-2">
							<span className="font-brand text-[clamp(34px,3.4vw,48px)] leading-none text-ink">{BRAND.cn}</span>
							<span className="font-mono text-[11px] tracking-[.22em] text-ink-3">{BRAND.en}</span>
						</div>
						<BrandSeal className="size-10 -translate-y-3" />
					</div>
					<p className="font-display text-[clamp(22px,2.2vw,30px)] leading-[1.25] text-accent-text italic">
						{BRAND.tagline}。
					</p>
					<p className="max-w-[34em] font-ui text-sm leading-relaxed text-ink-2">
						{BRAND.cn}由 <b className="font-semibold text-ink">{BRAND.author}</b> 独立设计、开发并维护：底子是开源的
						Reactive Resume
						原版，外观换成了中国传统锦绣羊与朱砂印。免费、无广告、无付费墙，简历数据只存在你自己的账号里。
					</p>
					<p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-ui text-[13px] text-ink-3">
						<a href={BRAND.siteUrl} target="_blank" rel="noopener" className={cn(linkClass, "text-ink-2")}>
							{BRAND.site} ↗
						</a>
						<span aria-hidden="true">·</span>
						<span>{BRAND.author} 出品</span>
					</p>
				</div>

				<div className="grid grid-cols-2 gap-x-8 gap-y-10 min-[640px]:grid-cols-4">
					{getColumns(story).map((column) => (
						<nav
							key={column.id}
							aria-labelledby={`footer-${column.id}`}
							className="flex min-w-0 flex-col gap-2.5 font-ui text-sm"
						>
							<h2 id={`footer-${column.id}`} className={cn(labelClass, "mb-1 text-ink-3")}>
								{column.title}
							</h2>
							<ul className="flex flex-col gap-2.5 pointer-coarse:gap-0">
								{column.links.map((link) => (
									<li key={link.label}>
										<FooterLinkItem link={link} />
									</li>
								))}
							</ul>
						</nav>
					))}
				</div>
			</div>

			<div className="relative z-1 mx-auto mt-16 flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line px-(--gutter) pt-5 font-ui text-[13px] leading-normal text-ink-3">
				<p className="flex flex-wrap items-center gap-2 text-balance">
					<span>© 2026 {BRAND.cn}</span>
					<span aria-hidden="true">·</span>
					<span>由 {BRAND.author} 独立设计与维护</span>
				</p>
				<p className="flex flex-wrap items-center gap-x-4 gap-y-1">
					<LanguageDoorway languagePicker={languagePicker} className={cn("gap-1.5", linkClass)} />
					<span>
						基于开源{" "}
						<a
							href={BRAND.upstreamUrl}
							target="_blank"
							rel="noopener"
							className="text-accent-text underline underline-offset-[3px] transition-colors hover:text-accent-hover"
						>
							Reactive Resume
						</a>
						（
						<a
							href={licenseUrl}
							className="text-accent-text underline underline-offset-[3px] transition-colors hover:text-accent-hover"
						>
							MIT
						</a>
						）二次定制
					</span>
					<span className="font-mono text-xs">v{__APP_VERSION__}</span>
				</p>
			</div>

			{story && <FooterDesk />}
		</footer>
	);
}

type DeskSpot = {
	/** Its box over the drawing, in percent of the drawing's width and height: left, top, width, height. */
	box: [number, number, number, number];
	number: string;
	label: string;
	href: string;
};

const getDeskSpots = (): DeskSpot[] => [
	{ box: [38.2, 71, 18.8, 24], number: "01", label: t`Write`, href: "#write" },
	{ box: [77.6, 72, 10.2, 12], number: "03", label: t`Check`, href: "#check" },
	{ box: [1.2, 60, 18.4, 26], number: "05", label: t`Share`, href: "#share" },
	{ box: [19.8, 56, 9.4, 26], number: "06", label: t`Prepare`, href: "#prepare" },
	{ box: [30.3, 15, 36.9, 53], number: "07", label: t`Remember`, href: "#remember" },
];

const spotStyle = ([left, top, width, height]: DeskSpot["box"]): CSSProperties => ({
	left: `${left}%`,
	top: `${top}%`,
	width: `${width}%`,
	height: `${height}%`,
});

const spotClass = "group/spot absolute rounded-lg outline-none max-[700px]:hidden";
const spotWashClass =
	"absolute inset-0 rounded-lg outline-[1.5px] outline-transparent transition-[background-color,outline-color] duration-standard outline-solid group-hover/spot:bg-[oklch(0.5_0.15_30/0.08)] group-hover/spot:outline-accent group-focus-visible/spot:bg-[oklch(0.5_0.15_30/0.08)] group-focus-visible/spot:outline-accent";
const spotLabelClass =
	"pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 flex -translate-x-1/2 translate-y-1 items-center gap-1.5 rounded-sm bg-ink px-2 py-1 font-ui text-xs font-medium whitespace-nowrap text-bg opacity-0 shadow-e2 transition-[opacity,translate] duration-standard ease-enter group-hover/spot:translate-y-0 group-hover/spot:opacity-100 group-focus-visible/spot:translate-y-0 group-focus-visible/spot:opacity-100";

// Phones crop the 3:1 drawing to a 16:10 box (object-fit: cover), so it renders at 1.875× the viewport width there.
const deskSizes = "(max-width: 699px) 188vw, (min-width: 1800px) 1800px, 100vw";

/**
 * The desk at the end of the page: a resume, letters, a calendar, glasses and a lamp in front of an open window. Day
 * in the light theme, night in the dark one. Each drawing is blended into the page (white vanishes into the light
 * page, black into the dark one), so the desk seems to stand on the footer itself.
 */
function FooterDesk() {
	const { resolvedTheme, toggleTheme } = useTheme();
	const lampLabel = resolvedTheme === "dark" ? t`Switch to light mode` : t`Switch to dark mode`;

	return (
		<div className="footer-desk">
			<div aria-hidden="true" className="footer-dawn" />
			<img
				src="/illustrations/footer-desk-light.webp"
				srcSet="/illustrations/footer-desk-light-1600.webp 1600w, /illustrations/footer-desk-light-2400.webp 2400w, /illustrations/footer-desk-light.webp 3200w"
				sizes={deskSizes}
				alt=""
				width={2172}
				height={724}
				loading="lazy"
				decoding="async"
				draggable={false}
				className="footer-desk-art mix-blend-multiply dark:hidden"
			/>
			<img
				src="/illustrations/footer-desk-dark.webp"
				srcSet="/illustrations/footer-desk-dark-1600.webp 1600w, /illustrations/footer-desk-dark-2400.webp 2400w, /illustrations/footer-desk-dark.webp 3200w"
				sizes={deskSizes}
				alt=""
				width={2172}
				height={724}
				loading="lazy"
				decoding="async"
				draggable={false}
				className="footer-desk-art hidden mix-blend-lighten dark:block"
			/>

			{getDeskSpots().map((spot) => (
				<a key={spot.href} href={spot.href} className={spotClass} style={spotStyle(spot.box)}>
					<span aria-hidden="true" className={spotWashClass} />
					<span className={spotLabelClass}>
						<span aria-hidden="true" className="font-mono text-[10px] opacity-60">
							{i18n.number(Number(spot.number), { minimumIntegerDigits: 2 })}
						</span>
						{spot.label}
					</span>
				</a>
			))}

			<button
				type="button"
				onClick={() => toggleTheme()}
				aria-label={lampLabel}
				className={spotClass}
				style={spotStyle([88, 30, 10, 51])}
			>
				<span aria-hidden="true" className={spotWashClass} />
				<span aria-hidden="true" className={spotLabelClass}>
					{lampLabel}
				</span>
			</button>
		</div>
	);
}
