"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contributionSchema, type ContributionInput } from "@/lib/validations/contribution";

export default function ContributionForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<ContributionInput>({
    resolver: zodResolver(contributionSchema),
  });

  const onSubmit = async (data: ContributionInput) => {
    // TODO: call API route
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <select {...register("type")}>
        <option value="navy">Navy Dues</option>
        <option value="tithe">Tithe</option>
        <option value="offering">Offering</option>
        <option value="building_fund">Building Fund</option>
        <option value="special">Special</option>
      </select>
      <input type="number" placeholder="Amount (NGN)" {...register("amount", { valueAsNumber: true })} />
      <input type="month" {...register("month")} />
      <button type="submit">Submit</button>
    </form>
  );
}
