// import React from 'react'
// import { Linkedin, Twitter } from 'lucide-react'
// import SectionHeader from '@/components/ui/SectionHeader'
// import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

// const team = [
//   { name: 'Asjad Ahamed', role: 'Founder & CEO', bio: 'Visionary leader with a passion for impactful digital products. Drives strategy, culture, and client success.', initials: 'AA', color: '#3dbe6c' },
//   { name: 'Fathima Rizna', role: 'Head of Design', bio: 'Award-winning designer crafting beautiful, intuitive experiences that convert and delight users.', initials: 'FR', color: '#ec4899' },
//   { name: 'Kavinda Perera', role: 'Lead Engineer', bio: 'Full-stack architect specializing in scalable Next.js and Node.js systems. Loves clean code.', initials: 'KP', color: '#3b82f6' },
//   { name: 'Nimasha Silva', role: 'AI/ML Engineer', bio: 'ML specialist building intelligent automation systems and recommendation engines for enterprise.', initials: 'NS', color: '#f59e0b' },
//   { name: 'Hasith Jayasena', role: 'Mobile Developer', bio: 'React Native and Flutter expert delivering polished cross-platform apps with native-level performance.', initials: 'HJ', color: '#8b5cf6' },
//   { name: 'Sithara Bandara', role: 'Project Manager', bio: 'Keeps everything running smoothly — bridging clients and dev teams with sharp communication.', initials: 'SB', color: '#14b8a6' },
// ]

// export default function TeamGrid() {
//   return (
//     <section id="team" className="section-padding bg-white">
//       <div className="container-custom">
//         <AnimatedSection>
//           <SectionHeader
//             eyebrow="The Team"
//             title="The people behind"
//             titleHighlight="the magic"
//             description="A diverse group of engineers, designers, and strategists united by a shared love of great software."
//           />
//         </AnimatedSection>

//         <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14" staggerDelay={0.08}>
//           {team.map((member) => (
//             <StaggerItem key={member.name}>
//               <div className="group bg-white rounded-apple-xl border border-apple-border-subtle shadow-apple p-7 hover:shadow-apple-xl hover:-translate-y-1 transition-all duration-350">
//                 <div className="flex items-center gap-4 mb-5">
//                   <div
//                     className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
//                     style={{ backgroundColor: member.color }}
//                   >
//                     {member.initials}
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-apple-black">{member.name}</h3>
//                     <p className="text-sm font-medium" style={{ color: member.color }}>{member.role}</p>
//                   </div>
//                 </div>
//                 <p className="text-sm text-apple-gray leading-relaxed mb-5">{member.bio}</p>
//                 <div className="flex gap-2 pt-4 border-t border-apple-border-subtle">
//                   <a href="#" aria-label={`${member.name} LinkedIn`}
//                     className="w-8 h-8 rounded-xl bg-apple-white border border-apple-border flex items-center justify-center text-apple-gray hover:text-blue-500 hover:border-blue-200 transition-all duration-200">
//                     <Linkedin className="w-3.5 h-3.5" />
//                   </a>
//                   <a href="#" aria-label={`${member.name} Twitter`}
//                     className="w-8 h-8 rounded-xl bg-apple-white border border-apple-border flex items-center justify-center text-apple-gray hover:text-sky-500 hover:border-sky-200 transition-all duration-200">
//                     <Twitter className="w-3.5 h-3.5" />
//                   </a>
//                 </div>
//               </div>
//             </StaggerItem>
//           ))}
//         </StaggerContainer>
//       </div>
//     </section>
//   )
// }
