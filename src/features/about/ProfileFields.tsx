import Image from "next/image";
import { Field } from "@/components/Field/Field";
import { UploadDrop } from "@/components/UploadDrop/UploadDrop";
import { copy } from "@/copy";
import { NAME_MAX, type NameError } from "@/features/profile/validate";
import { Input } from "@/components/ui/input";
import { fieldLine } from "./styles";

type Props = { name: string; photoUrl: string | null; nameError?: NameError; photoError?: "type" | "size" };

// F-12.R23: when an artist edits their story, their name and photo come first — what buyers see above the story.
export function ProfileFields({ name, photoUrl, nameError, photoError }: Props) {
  const c = copy.about;
  return (
    <>
      <Field id="ab-name" label={c.name} error={nameError ? c.nameErrors[nameError] : null}>
        <Input id="ab-name" className={fieldLine} name="name" autoComplete="name" maxLength={NAME_MAX} defaultValue={name} />
      </Field>
      <div className="grid justify-items-start gap-4 *:nth-2:w-full">
        {photoUrl && <Image className="size-18 rounded-none object-cover" src={photoUrl} alt={c.currentPhoto} width={72} height={72} />}
        <UploadDrop
          id="ab-photo" name="photo" label={c.photo} hint={c.photoHint} maxBytes={8 * 1024 * 1024}
          tooBig={copy.artist.form.errors.photo.size} error={photoError && copy.artist.form.errors.photo[photoError]}
        />
        {photoUrl && <label className="inline-flex min-h-12 items-center gap-2 text-small"><input type="checkbox" name="removePhoto" /> {c.removePhoto}</label>}
      </div>
    </>
  );
}
