import GuestForm from "../GuestForm";
import { createVocesGuest } from "../actions";

export default function NewVocesGuestPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Nuevo invitado</h1>
      <GuestForm action={createVocesGuest} />
    </div>
  );
}
