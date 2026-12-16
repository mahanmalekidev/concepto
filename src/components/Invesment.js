import InvesmentItem from "./InvesmentItem";

export default function Invesment() {
  return (
    <div id="invesment" className="px-4 mt-7 grid justify-center grid-cols-1 grid-rows-3 lg:grid-cols-3 lg:grid-rows-1">
      <InvesmentItem number="112,610" text="شرکت فعال" />
      <InvesmentItem number="11" text="میلیارد تومان سرمایه گذاری" />
      <InvesmentItem number="496" text="سرمایه گذار" />
    </div>
  )
}
