import React from 'react'

const student = {
  name: 'Biplob Kumar',
  registerNumber: '2500031486',
  department: 'CSE',
}

const attendanceData = [
  { subject: 'Mathematics', attendance: 88 },
  { subject: 'Data Structures', attendance: 74 },
  { subject: 'Python', attendance: 67 },
  { subject: 'DDCA', attendance: 59 },
  { subject: 'Front End Development', attendance: 81 },
]

const getAttendanceStyles = (percentage) => {
  if (percentage > 75) {
    return {
      badge: 'bg-green-100 text-green-800 border-green-200',
      bar: 'bg-green-500',
      card: 'border-green-200',
      label: 'Above 75%',
    }
  }

  if (percentage >= 60) {
    return {
      badge: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      bar: 'bg-yellow-500',
      card: 'border-yellow-200',
      label: '60-75%',
    }
  }

  return {
    badge: 'bg-red-100 text-red-800 border-red-200',
    bar: 'bg-red-500',
    card: 'border-red-200',
    label: 'Below 60%',
  }
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <nav className="bg-slate-900 text-white shadow">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <h1 className="text-lg font-bold tracking-wide">Student Attendance Dashboard</h1>
          <div className="text-sm leading-6 sm:text-right">
            <p>
              <span className="font-semibold">Student Name:</span> {student.name}
            </p>
            <p>
              <span className="font-semibold">Register Number:</span> {student.registerNumber}
            </p>
            <p>
              <span className="font-semibold">Department:</span> {student.department}
            </p>
          </div>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <section>
          <h2 className="text-xl font-semibold">Subject-wise Attendance</h2>
          <p className="mt-1 text-sm text-slate-600">Green: Above 75% | Yellow: 60-75% | Red: Below 60%</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {attendanceData.map((item) => {
              const styles = getAttendanceStyles(item.attendance)

              return (
                <article
                  key={item.subject}
                  className={`rounded-xl border-2 bg-white p-5 shadow-sm transition hover:shadow-md ${styles.card}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-base font-semibold text-slate-800">{item.subject}</h3>
                    <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${styles.badge}`}>
                      {styles.label}
                    </span>
                  </div>

                  <p className="mt-4 text-3xl font-bold">{item.attendance}%</p>

                  <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full ${styles.bar}`}
                      style={{ width: `${item.attendance}%` }}
                      aria-hidden="true"
                    />
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}