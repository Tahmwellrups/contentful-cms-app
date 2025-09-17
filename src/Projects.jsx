import useFetchProjects from './fetchProjects'

function Projects() {
  const { projects, isLoading } = useFetchProjects()

  if(isLoading) {
    return <div className="loading" style={{marginTop: '6rem'}}></div>
  }

  return (
    <section className="projects">
      <div className="title">
        <h2>projects</h2>
        <div className="title-underline"></div>
      </div>
      <div className="projects-center">
        {projects.map((project) => {
          const { id, url, title, img } = project

          return (
            <a key={id} href={url} className="project" target='_blank' rel='noreferrer'>
              <img src={img} alt={title} className="img" />
              <h5>{title}</h5>
            </a>
          )
        })}
      </div>
    </section>
  )
}

export default Projects
