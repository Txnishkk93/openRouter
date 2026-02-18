import { Type as t, type Static } from "@sinclair/typebox"

export namespace AuthModel {

  export const signinSchema = t.Object({
    email: t.String(),
    password: t.String(),
  })

  export type SigninSchema = Static<typeof signinSchema>

  export const signinResponseSchema = t.Object({
    token: t.String(),
  })

  export type SigninResponseSchema = Static<typeof signinResponseSchema>

  export const signupSchema = t.Object({
    email: t.String(),
    password: t.String(),
  })

  export type SignupSchema = Static<typeof signupSchema>

  export const signupResponseSchema = t.Object({
    token: t.String(),
  })

    export const signupFailedResponseSchema=t.Object({
        message:t.Literal("Error while signing up")
    })

  export type signupFailedResponseSchema=Static<typeof signupFailedResponseSchema>
  export type SignupResponseSchema = Static<typeof signupResponseSchema>
}
