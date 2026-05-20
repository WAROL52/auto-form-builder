import { functionalUpdate } from "@tanstack/react-form"
import * as validCore from '@validex/core'

import { HTMLInputTypeAttribute } from "react"
import z, { GlobalMeta, ZodAny } from "zod"


type T = HTMLInputTypeAttribute

type ValidFormat = keyof typeof validFormats
type ValidFormatName = (typeof validFormats)[ValidFormat]

interface GlobalMetaValid {
	description?: string,
	icon?: string,
	mask?: string,
}
declare module "zod" {
	interface GlobalMeta extends GlobalMetaValid {
		pattern?: string,
		title?: string,
		format?: ValidFormat,
	}
}


export function createRegistryZodValidation<T extends Record<ValidFormatName, z.ZodTypeAny>>(registry: T)
	: {
		[K in keyof T]: (title?: string, meta?: GlobalMetaValid) => T[K]
	} {
	return Object.fromEntries(
		Object.entries(registry).map(([key, schema]) => [
			key,
			(title?: string, meta?: GlobalMetaValid) => {
				return schema.meta({
					...meta,
					format: formatKey(key),
					title: title,
				})
			}
		])
	) as any
}

export const validFormats = {
	"email": "Email",
	"text": "Text",
	"textarea": "Textarea",
	"rich-text": "RichText",
	"number": "Number",
	"color": "Color",

	"date": "Date",
	"datetime": "Datetime",
	"duration": "Duration",
	"time": "Time",
	"week": "Week",
	"month": "Month",

	"file": "File",
	"hidden": "Hidden",
	"password": "Password",
	"range": "Range",
	"tel": "Tel",

	"url": "Url",
	"ipv4": "IPv4",
	"ipv6": "IPv6",
	"base64url": "Base64URL",
	"mac": "MAC",

	"emoji": "Emoji",
	"uuid": "UUID",
	"cuid": "CUID",
	"cuid2": "CUID2",
	"ulid": "ULID",
	"nanoid": "NanoID",
	"cidrv4": "CIDRv4",
	"cidrv6": "CIDRv6",

	slug: "Slug"
} as const

function formatKey(key: string): ValidFormat | undefined {
	const entry = Object.entries(validFormats).find(([_, value]) => value === key)
	if (!entry) {
		return undefined
	}
	return entry[0] as ValidFormat
}


export const valid = createRegistryZodValidation({
	Text: z.string(),
	Textarea: z.string(),
	RichText: z.string(),
	Email: z.email(),
	Number: z.number(),
	Color: z.string(),
	Date: z.date(),
	File: z.file(),
	Hidden: z.string(),
	Month: z.string(),
	Password: z.string(),
	Range: z.number(),
	Tel: z.string().regex(/^\+?[1-9]\d{1,14}$/),
	Url: z.url(),
	Week: z.string(),
	IPv4: z.ipv4(),
	IPv6: z.ipv6(),
	Base64URL: z.base64url(),
	MAC: z.mac(),
	Emoji: z.emoji(),
	UUID: z.uuid(),
	CUID: z.cuid(),
	CUID2: z.cuid2(),
	ULID: z.ulid(),
	NanoID: z.nanoid(),
	CIDRv4: z.cidrv4(),
	CIDRv6: z.cidrv6(),
	Datetime: z.iso.datetime(),
	Duration: z.iso.duration(),
	Time: z.iso.time(),
	Slug: z.string()
		.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
		.meta({
			format: "slug"
		}),
})

