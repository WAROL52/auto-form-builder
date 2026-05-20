import z from "zod";
import { valid } from "./valid-types";


export type ZodBaseType =
  | "string"
  | "number"
  | "boolean"
  | "enum"
  | "array"
  | "object"
  | "date"
  | "unknown";

declare module "zod" {
  interface GlobalMeta {
    

	// // show if field is string
	// "x-ui"?:{

	// }
  }

}
 
// forces TypeScript to consider the file a module
export {}

const dataSchema = z.object({
	fieldEmail:valid.Email("Email Address",{
		description:"Please enter a valid email address.",
		icon:"email",
	}),
	ipv4:valid.IPv4(),
	slug:valid.Slug(),
	fieldString: z.string(),
	fieldNumber: z.number(),
	fieldBoolean: z.boolean(),
	fieldEnum: z.enum(["option1", "option2", "option3"]),
	fieldArray: z.array(z.string()),
	fieldObject: z.object({
		subField1: z.string(),
		subField2: z.number(),
	}),
	fieldDate: z.iso.datetime(),
}).meta({
	object:{
		
	}
})
const formSchema = z.object({
  // Identity Step (Strings)
  firstName: z.string().min(2, "First name is too short"),
  lastName: z.string().min(2).max(50),
  email: z.string().email("Invalid email format"),
  phone: valid.Tel(),

  // Details Step (Date, Number, Enum, Boolean)
  birthDate: z.iso.date(),
  age: z.number().min(18, "Must be at least 18").max(100),
  role: z.enum(["admin", "user", "guest"]),
  notifications: z.boolean().default(true),

  // Extra Infos (Array, Object)
  bio: z.string().max(500),
  socials: z
	.array(
	  z.object({
		url: z.string().url("Must be a valid URL"),
	  }),
	)
	.min(1),
  preferences: z.object({
	theme: z.enum(["light", "dark", "system"]),
	marketing: z.boolean(),
  }),
});
const jsonSchema = formSchema.toJSONSchema({
	io:"output",
})

console.log(JSON.stringify(jsonSchema, null, 2));
