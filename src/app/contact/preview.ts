import { check, type Result } from "./check";

/** Takes the place of actions.ts on GitHub Pages, which has no server. The form is checked, but nothing is saved. */
export async function book(_: Result, form: FormData): Promise<Result> {
  const { errors } = check(form);
  return errors ? { errors } : { preview: true };
}
