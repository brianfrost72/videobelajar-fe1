// CourseCard.js
export function CourseCard({ course }) {
  return (
    <a href={course.link} className="course-card">
      <img src={course.image} alt={course.title} />
      <div className="course-body">
        <h3>{course.title}</h3>
        <div className="desc">
          Mulai transformasi dengan instruktur profesional.
        </div>
        <div className="instructor">
          <img src="https://randomuser.me/api/portraits/women/1.jpg" alt="" />
          <div>
            <span className="name">{course.instructor}</span>
            <span className="role">{course.role}</span>
          </div>
        </div>
        <div className="rating-price">
          <div className="rating">
            {course.rating} ⭐ ({course.reviews})
          </div>
          <div className="price">
            <span className="old">Rp {course.priceOld.toLocaleString()}</span>
            <span className="new">Rp {course.priceNew.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </a>
  );
}

// CoursePage.js
import React, { useState } from "react";
import { FilterSidebar } from "./FilterSidebar";
import { TopBar } from "./TopBar";
import { CourseList } from "./CourseList";
import { Pagination } from "./Pagination";

export function CoursePage({ data }) {
  const [filter, setFilter] = useState({
    bidang: [],
    harga: "",
    durasi: "",
    search: "",
  });
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);

  // ... lakukan filtering data di sini
  const filteredCourses = data.filter(
    (course) =>
      // cek field filter (contoh logika, silakan sesuaikan)
      (filter.bidang.length === 0 || filter.bidang.includes(course.bidang)) &&
      (!filter.harga || course.harga === filter.harga) &&
      (!filter.durasi || course.durasi === filter.durasi) &&
      course.title.toLowerCase().includes(filter.search.toLowerCase())
  );

  // Pagination logic contoh
  const perPage = 6;
  const pagedCourses = filteredCourses.slice(
    (page - 1) * perPage,
    page * perPage
  );

  return (
    <div className="main-section">
      <FilterSidebar filter={filter} setFilter={setFilter} />
      <section className="courses">
        <TopBar
          filter={filter}
          setFilter={setFilter}
          sort={sort}
          setSort={setSort}
        />
        <CourseList courses={pagedCourses} />
        <Pagination
          total={filteredCourses.length}
          page={page}
          perPage={perPage}
          setPage={setPage}
        />
      </section>
    </div>
  );
}
