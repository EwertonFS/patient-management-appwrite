import AppointmentForm from "@/components/forms/AppointmentForm";
import { getPatient } from "@/lib/actions/patient.actions";
import Image from "next/image";

export const NewAppointment = async ({
  params: { userId },
}: SearchParamProps) => {
  
  const patient = await getPatient(userId);
  console.log(patient);

  if (!userId) {
    console.log("Erro: userId é nulo ou indefinido");
    return;
  }

  try {
    const patient = await getPatient(userId);
    if (patient) {
      console.log("LISTAPACIENTES", patient.$id);
    } else {
      console.log("Erro: Não foi possível encontrar o paciente");
    }
  } catch (error) {
    console.log("Erro ao buscar paciente:", error);
  }

  return (
    <div className="flex h-screen max-h-screen">
      <section className="remove-scrollbar container my-auto">
        <div className="sub-container max-w-[860px] flex-1 justify-between">
          <Image
            src="/assets/icons/logo-full.svg"
            height={1000}
            width={1000}
            alt="patient"
            className="mb-12 h-10 w-fit"
          />
          <AppointmentForm
            type="create"
            userId={userId}
            patientId={patient ? patient.$id : "null"}
            // appointment={undefined}
            // setOpen={function (open: boolean): void {
            //   throw new Error("Function not implemented.");
            // }}
          />
        </div>

        <p className="copyright mt-10 py-12">©2025 Carepulse</p>
      </section>

      <Image
        src="/assets/images/appointment-img.png"
        alt="appointment"
        height={1000}
        width={1000}
        className="side-img max-w-[390px] bg-bottom"
      />
    </div>
  );
};

export default NewAppointment;
