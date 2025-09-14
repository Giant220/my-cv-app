import React from "react";

function Home() {
  return (
    <div className="home">
      <div className="top-row">
        <div className="card profile-card">
          <div className="profile-row">
            <img
              src=""
              alt="Profile"
              className="profile-pic"
            />
            <div className="profile-text">
              <h1>Kaemane Makhetha</h1>
              <p className="bio">
                Passionate, self-driven developer looking to change the world through Technology<br/>
                With over three years experience working in the Information Technology field,developing apps for VCL,LHDA and other high tech companies
              .Also equipped with great photoshop skills, creatively designing logos and cards suitable for any occassion.<br/>
              <h3>Languages spoken</h3>
              <ul>
                  <li>Sesotho</li>
                  <li>English</li>
                  <li>Isizulu</li>

              </ul>
              </p>
            </div>
          </div>

          <p className="bio">
            <hr />
            Good in C++, JavaScript, Java, Python and have also mastered backend
            development through MySQL and PostgreSQL
            <hr />
            I also believe highly in hard work and believe that it conquers all
            which makes me believe I’m unstoppable.
          </p>
        </div>

        <div className="card">
          <h2>Education</h2>
          <ul>
            <li>
              2019-2023-BSc in Information Technology - Limkokwing University Of Creative Technology
              <h4>Projects:</h4><hr/>

              POS Systems<br></br>
              Online Store web app<br/>
              Temperature monitoring using VHDL<br/>
              Guessing game using C++

            </li>
            <li>
            2018-LGCSE - Kolonyama High School
            </li>
          </ul>
        </div>
      </div>

      <div className="card big-card">
        <h2>Skills</h2>
        <ul className="skills-list">
          <li>C++</li>
          <li>JavaScript</li>
          <li>HTML & CSS</li>
          <li>Python</li>
          <li>MySQL & PostgreSQL</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
