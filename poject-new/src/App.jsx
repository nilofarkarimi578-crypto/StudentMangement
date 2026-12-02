import { useState, useMemo } from "react";

import {
    Users,
    Award,
    TrendingUp,
    GraduationCap,
    Search,
    CheckCircle,
    XCircle,
} from "lucide-react";

// Students Data
const StudentsData = [
    { id: 1, name: "Ali", age: 23, grade: "A", score: 97 },
    { id: 2, name: "Ahmad", age: 24, grade: "B", score: 83 },
    { id: 3, name: "Hamid", age: 23, grade: "A", score: 90 },
    { id: 4, name: "Abozar", age: 19, grade: "B", score: 89 },
    { id: 5, name: "Mahram", age: 21, grade: "A", score: 50 },
    { id: 6, name: "Faiz", age: 16, grade: "A", score: 67},
    { id: 7, name: "Negin", age: 19, grade: "A", score: 92 },
    { id: 8, name: "Saha", age: 56, grade: "A", score: 45 },
    { id: 9, name: "Nargis", age: 23, grade: "B", score: 78 },
    { id: 10, name: "shaq", age: 23, grade: "B", score: 40 },
    { id: 11, name: "Yas", age: 23, grade: "D", score: 56 },
];

function App() {

    // States
    const [search, setSearch] = useState("");
    const [selectGrade, setSelectGrade] = useState("All");
    const [sort, setSort] = useState("name");

    // Statistics
    const stats = useMemo(() => {

        const total = StudentsData.length;

        const totalScore = StudentsData.reduce(
            (sum, student) => sum + student.score,
            0
        );

        const average = totalScore / total;

        const highest = Math.max(
            ...StudentsData.map((student) => student.score)
        );

        const passed = StudentsData.filter(
            (student) => student.score >= 50
        ).length;

        return {
            total,
            average: average.toFixed(1),
            highest,
            passed,
        };

    }, []);

    // Search, Filtering and Sorting
    const filterStudents = useMemo(() => {

        let result = [...StudentsData];

        // Search by name
        if (search.trim() !== "") {
            result = result.filter((student) =>
                student.name.toLowerCase().includes(search.toLowerCase())
            );
        }

        // Filter by Grade
        if (selectGrade !== "All") {
            result = result.filter(
                (student) => student.grade === selectGrade
            );
        }

        // Sorting
        if (sort === "name") {
            result.sort((a, b) =>
                a.name.localeCompare(b.name)
            );

        } else if (sort === "highest") {
            result.sort((a, b) => b.score - a.score);

        } else if (sort === "lowest") {
            result.sort((a, b) => a.score - b.score);
        }

        return result;

    }, [search, selectGrade, sort]);


    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6">

                {/* Header */}
                <h1 className="text-3xl font-bold text-center mb-8">
                    Student Management Dashboard
                </h1>


                {/* Statistics Dashboard */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

                    <div className="bg-blue-100 p-5 rounded-xl">
                        <Users className="text-blue-600 mb-2" size={28} />
                        <p className="text-gray-600">Total Students</p>
                        <h2 className="text-3xl font-bold text-blue-700">
                            {stats.total}
                        </h2>
                    </div>

                    <div className="bg-green-100 p-5 rounded-xl">
                        <TrendingUp className="text-green-600 mb-2" size={28} />
                        <p className="text-gray-600">Average Score</p>
                        <h2 className="text-3xl font-bold text-green-700">
                            {stats.average}
                        </h2>
                    </div>

                    <div className="bg-purple-100 p-5 rounded-xl">
                        <Award className="text-purple-600 mb-2" size={28} />
                        <p className="text-gray-600">Highest Score</p>
                        <h2 className="text-3xl font-bold text-purple-700">
                            {stats.highest}
                        </h2>
                    </div>

                    <div className="bg-orange-100 p-5 rounded-xl">
                        <GraduationCap className="text-orange-600 mb-2" size={28} />
                        <p className="text-gray-600">Passed Students</p>
                        <h2 className="text-3xl font-bold text-orange-700">
                            {stats.passed}
                        </h2>
                    </div>

                </div>


                {/* Search and Filters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

                    {/* Search */}
                    <div className="relative">

                        <Search
                            className="absolute left-3 top-3 text-gray-400"
                            size={20}
                        />

                        <input
                            type="text"
                            placeholder="Search students..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-3 pl-10 outline-none focus:ring-2 focus:ring-blue-400"
                        />

                    </div>


                    {/* Grade Filter */}
                    <select
                        value={selectGrade}
                        onChange={(e) => setSelectGrade(e.target.value)}
                        className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
                    >
                        <option value="All">All Grades</option>
                        <option value="A">Grade A</option>
                        <option value="B">Grade B</option>
                        <option value="C">Grade C</option>
                    </select>


                    {/* Sorting */}
                    <select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
                    >
                        <option value="name">Name (A-Z)</option>
                        <option value="highest">Highest Score</option>
                        <option value="lowest">Lowest Score</option>
                    </select>

                </div>


                {/* Students Table */}
                <div className="flex justify-between items-center mb-4">

                    <h2 className="text-xl font-bold">
                        Students List
                    </h2>

                    <span className="text-gray-500">
                        {filterStudents.length} Students
                    </span>

                </div>


                <div className="overflow-x-auto">

                    <table className="w-full text-left border-collapse">

                        <thead>
                            <tr className="bg-gray-100">

                                <th className="p-3 border">ID</th>
                                <th className="p-3 border">Name</th>
                                <th className="p-3 border">Age</th>
                                <th className="p-3 border">Grade</th>
                                <th className="p-3 border">Score</th>
                                <th className="p-3 border">Status</th>

                            </tr>
                        </thead>


                        <tbody>

                            {filterStudents.map((student) => (

                                <tr key={student.id} className="hover:bg-gray-50">

                                    <td className="p-3 border">
                                        {student.id}
                                    </td>

                                    <td className="p-3 border font-medium">
                                        {student.name}
                                    </td>

                                    <td className="p-3 border">
                                        {student.age}
                                    </td>

                                    <td className="p-3 border">

                                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                                            {student.grade}
                                        </span>

                                    </td>

                                    <td className="p-3 border font-semibold">
                                        {student.score}
                                    </td>

                                    <td className="p-3 border">

                                        {student.score >= 50 ? (

                                            <span className="text-green-600 flex items-center gap-1">
                                                <CheckCircle size={17} />
                                                Passed
                                            </span>

                                        ) : (

                                            <span className="text-red-600 flex items-center gap-1">
                                                <XCircle size={17} />
                                                Failed
                                            </span>

                                        )}

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>


                {/* Empty State */}
                {filterStudents.length === 0 && (

                    <div className="text-center bg-red-50 text-red-600 p-6 rounded-lg mt-4">
                        No students found!
                    </div>

                )}

            </div>

        </div>
    );
}

export default App;