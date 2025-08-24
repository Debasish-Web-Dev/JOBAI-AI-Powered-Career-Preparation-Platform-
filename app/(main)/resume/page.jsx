// "use client"

import { getResume } from "@/actions/resume";
import ResumeBuilder from "./_components/resume-builder";

export default async function ResumePage() {
  const resume = await getResume();

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      <ResumeBuilder initialContent={resume?.content} />
    </div>
  );
}


// "use client";

// import { useEffect, useState } from "react";
// import { getResume } from "@/actions/resume";
// import ResumeBuilder from "./_components/resume-builder";

// export default function ResumePage() {
//   const [resume, setResume] = useState(null);

//   useEffect(() => {
//     const fetchResume = async () => {
//       const result = await getResume();
//       setResume(result);
//     };
//     fetchResume();
//   }, []);

//   return (
//     <div className="max-w-4xl mx-auto py-6 px-4">
//       {resume && <ResumeBuilder initialContent={resume.content} />}
//     </div>
//   );
// }
