import { createClient } from 'contentful'
import { useEffect, useState } from 'react'

const client = createClient({
  space: 'b3r8f8h3e5mw',
  environment: 'master',
  accessToken: import.meta.env.VITE_API_KEY,
})

const useFetchProjects = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [projects, setProjects] = useState([])

  const getData = async () => {
    try {
      const response = await client.getEntries({ content_type: 'projects' })
      const data = response.items.map((item) => {
        const id = item.sys.id
        const { url, title, image } = item.fields
        const img = image?.fields?.file?.url

        return { id, url, title, img }
      })
      setProjects(data)
      setIsLoading(false)
    } catch (error) {
      console.log(error)
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  return { isLoading, projects }
}

export default useFetchProjects
