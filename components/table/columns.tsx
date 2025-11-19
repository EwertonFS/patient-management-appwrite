"use client";

// import { Button } from "@/components/ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";

import { ColumnDef } from "@tanstack/react-table";
// import { MoreHorizontal } from "lucide-react";
import { StatusBadge } from "../statusBadge";
import { Appointment } from "@/types/appwritte.types";
import { formatDateTime } from "@/app/lib/utils";
import { Doctors } from "@/constants";
import Image from "next/image";
import AppointmentModal from "../AppointmentModal";

// altere o generic
export const columns: ColumnDef<Appointment>[] = [
  {
    header: "ID",
    // porque o row index + 1
    cell: ({ row }) => <p className="text-14-medium">{row.index + 1}</p>,
  },
  {
    accessorKey: "patient",
    header: "Patient",
    cell: ({ row }) =>
      //     (
      //   <p className="text-14-medium">{row.original.patient.name}</p>
      // ),
      {
        const appointment = row.original;

        // Adicionando uma verificação de segurança para evitar erros
        return (
          <p>
            {appointment.patient && appointment.patient.name
              ? appointment.patient.name
              : "Unknown"}
          </p>
        );
      },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <div className="min-w-[115px]">
        <StatusBadge status={row.original.status} />
      </div>
    ),
  },
  {
    accessorKey: "schedule",
    header: "Appointment",
    cell: ({ row }) => {
      const appointment = row.original;
      return (
        <p className="text-14-regular min-w-[100px]">
          {formatDateTime(appointment.schedule).dateTime}
        </p>
      );
    },
  },
  {
    accessorKey: "primaryPhysician",
    header: "Doctor",
    cell: ({ row }) => {
      const appointment = row.original;

      const doctor = Doctors.find(
        (doctor) => doctor.name === appointment.primaryPhysician
      );

      return (
        <div className="flex items-center gap-3">
          <Image
            src={doctor ? doctor.image : "/assets/images/default-doctor.png"}
            alt="doctor"
            width={100}
            height={100}
            className="size-8"
          />
          <p className="whitespace-nowrap">Dr. {doctor?.name}</p>
        </div>
      );
    },
  },
 {
   id: "actions",
    header: () => <div className="pl-4">Actions</div>,
    // descobrir essa tipagem no row
    cell: ({ row: { original: data } }) => {
      // const appointment = row.original;

      return (
        <div className="flex gap-1">
          <AppointmentModal
            type="schedule"
            patientId={data.patient?.$id}
            userId={data.userId}
            appointment={data}
            // title="Schedule Appointment"
            // description="Please confirm the following details to schedule."
          />
          <AppointmentModal
            type="cancel"
            patientId={data.patient?.$id}
            userId={data.userId}
            appointment={data}
            // title="Cancel Appointment"
            // description="Are you sure you want to cancel this appointment?"
          />
        </div>
      );
    },
  },
];
