import type { SVGProps } from "react";
import { cn } from "@reactive-resume/utils/style";

/**
 * 杨记简历 · 品牌常量。上游 Reactive Resume（MIT）的二次定制版，
 * 由杨（gatsbyzz.site）独立设计、开发与维护。
 */
export const BRAND = {
	cn: "杨记简历",
	full: "杨记简历工坊",
	en: "YANG'S RESUME STUDIO",
	tagline: "一针一线，绣出锦绣前程",
	author: "杨",
	site: "gatsbyzz.site",
	siteUrl: "https://gatsbyzz.site",
	sourceUrl: "https://github.com/yzzdiao/reactive-resume",
	upstreamUrl: "https://github.com/reactive-resume/reactive-resume",
} as const;

/** 白文「杨」字朱印：站长的个人落款，用在页头、页脚、登录页。 */
export function BrandSeal({ className, ...props }: SVGProps<SVGSVGElement>) {
	return (
		<svg viewBox="0 0 40 40" aria-hidden="true" className={cn("size-8 shrink-0", className)} {...props}>
			<rect width="40" height="40" rx="7" fill="#A8372A" />
			<rect
				x="3"
				y="3"
				width="34"
				height="34"
				rx="5"
				fill="none"
				stroke="#FFF6EE"
				strokeOpacity=".55"
				strokeWidth="1.2"
			/>
			<text
				x="20"
				y="29.5"
				textAnchor="middle"
				fontFamily='"Noto Serif SC","Noto Serif CJK SC","Songti SC","STSong","SimSun",serif'
				fontWeight="700"
				fontSize="25"
				fill="#FFF6EE"
			>
				杨
			</text>
		</svg>
	);
}
