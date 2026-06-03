import { createClient } from '@supabase/supabase-js'
import Sidebar from './components/Sidebar'
import CourseCard from './components/CourseCard'
import HeroTile from './components/HeroTile'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default async function Home() {
  const { data: courses } = await supabase
    .from('courses')
    .select('*')

  return (
    <main className="min-h-screen bg-gray-950 text-white flex">
      <Sidebar />
      <div className="ml-20 p-8 w-full">
        <HeroTile/>
        <div className="grid grid-cols-2 gap-4">
          {courses?.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </div>
    </main>
  )
}