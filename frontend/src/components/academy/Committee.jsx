import csImage from "../../assets/cs.png";
import Header from "../home-page/Header";
import Footer from "../home-page/Footer";
import { useEffect, useState } from "react";

export default function Committee() {

  const [committees, setCommittees] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  // FETCH DATA
  const fetchData = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/V1/committee_member");
    const data = await res.json();

    const members = data.data;

    // GROUP BY COMMITTEE
    const grouped = members.reduce((acc, item) => {

      const id = item.committee_id;

      if (!acc[id]) {
        acc[id] = {
          id,
          name: item.committee?.name,
          description: item.committee?.description, // responsibilities
          members: []
        };
      }

      acc[id].members.push({
        name: item.teacher?.name,
        role: item.role,
        image: item.teacher?.image
      });

      return acc;
    }, {});

    setCommittees(Object.values(grouped));
  };

  // SPLIT RESPONSIBILITIES BY ENTER
  const formatResponsibilities = (text) => {
    if (!text) return [];

    return text
      .split(/\r?\n/) // supports \n and \r\n
      .filter(line => line.trim() !== "");
  };

  if (committees.length === 0) {
    return <div className="text-center text-white p-10">Loading...</div>;
  }

  return (
    <>
      <Header />

      <div className="bg-slate-100 min-h-screen">

        {/* TITLE */}
        <div className="text-center py-14 mt-14 bg-white shadow">
          <h1 className="text-4xl font-bold text-gray-800">
            Committees
          </h1>
        </div>

        <div className="container mx-auto px-6 py-12 space-y-16">

          {committees.map((committee) => {

            // HEAD + MEMBERS SPLIT
            const head = committee.members.find(m => m.role === "Head");
            const others = committee.members.filter(m => m.role !== "Head");

            return (
              <div
                key={committee.id}
                className="bg-white rounded-2xl shadow-lg p-8"
              >

                {/* NAME */}
                <h2 className="text-2xl font-bold text-blue-900 mb-2">
                  {committee.name}
                </h2>

                {/* RESPONSIBILITIES */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">
                    Responsibilities
                  </h4>

                  <ul className="space-y-2 text-gray-600">
                    {formatResponsibilities(committee.description).map((item, index) => (
                      <li key={index} className="flex gap-2">
                        <span className="font-bold text-blue-700">
                          {index + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* HEAD (HIGHLIGHTED) */}
                {head && (
                  <div className="mb-10 p-5 rounded-xl border-2 border-blue-600 bg-blue-50 flex items-center gap-4">

                    <img
                      src={
                        head.image
                          ? `http://127.0.0.1:8000/storage/${head.image}`
                          : csImage
                      }
                      className="w-20 h-20 rounded-full object-cover border-2 border-blue-700"
                    />

                    <div>
                      <h3 className="text-xl font-bold text-blue-900">
                        {head.name}
                      </h3>

                      <p className="text-blue-600 font-medium">
                        Head of Committee
                      </p>
                    </div>

                  </div>
                )}

                {/* MEMBERS */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-6">
                    Members
                  </h4>

                  <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                    {others.map((member, i) => (
                      <div
                        key={i}
                        className="bg-slate-50 border rounded-xl p-5 text-center hover:shadow-md transition"
                      >

                        <img
                          src={
                            member.image
                              ? `http://127.0.0.1:8000/storage/${member.image}`
                              : csImage
                          }
                          className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"
                        />

                        <h4 className="font-semibold text-gray-800">
                          {member.name}
                        </h4>

                        <p className="text-sm text-blue-600">
                          {member.role}
                        </p>

                      </div>
                    ))}

                  </div>
                </div>

              </div>
            );
          })}

        </div>
      </div>

      <Footer />
    </>
  );
}