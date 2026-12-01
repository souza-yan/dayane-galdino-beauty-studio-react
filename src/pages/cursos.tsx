import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import { courses } from '../data/courses';

function Cursos() {
  return (
    <div className="coursesPage">

      <Header backTo="/" backAriaLabel="Voltar para a página inicial" />


      <main>

      {/* LISTA DE CURSOS */}

      <section className="coursesList">

        <div className="coursesSectionHeading">

          <p className="kicker">Meus cursos</p>

          <h2>
            Escolha o curso ideal
            <br />
            <em>para você.</em>
          </h2>

          <p>
            Conheça as opções disponíveis e encontre o conteúdo
            que mais combina com seus objetivos.
          </p>

        </div>


        <div className="courseGrid">

          {courses.map((course) => (

            <article
              className="courseCard"
              key={course.id}
            >

              <div className="courseCardImage">

                <img
                  src={course.image}
                  alt={course.title}
                  loading="lazy"
                />

                <span className="courseCategory">
                  {course.category}
                </span>

              </div>


              <div className="courseCardContent">

                <div className="courseIcon">
                  <Sparkles size={19} />
                </div>

                <h3>
                  {course.title}
                </h3>

                <p>
                  {course.shortDescription}
                </p>

                <Link
                  to={`/cursos/${course.slug}`}
                  className="courseButton"
                >
                  Ver se é ideal para mim
                  <ArrowRight size={17} />
                </Link>

              </div>

            </article>

          ))}

        </div>

      </section>

    </main>


      <Footer />
      <WhatsAppButton />

    </div >
  );
}

export default Cursos;