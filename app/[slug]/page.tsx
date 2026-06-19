import { getClient } from "./lib/apollo-client";
import { GET_PAGE_BY_SLUG, GET_HEADER_MENU } from "./lib/graphql/queries";

export default async function Page({ params }: { params: { slug: string } }) {
  const client = getClient();
  
  const { data: pageData } = await client.query({
    query: GET_PAGE_BY_SLUG,
    variables: { slug: params.slug, language: "mn" },
    context: {
      fetchOptions: {
        next: { revalidate: 60 }
      }
    }
  });
  
  const { data: menuData } = await client.query({
    query: GET_HEADER_MENU,
    variables: { language: "mn" },
    context: {
      fetchOptions: {
        next: { revalidate: 60 }
      }
    }
  });
  
  const page = pageData?.cpPage;
  const menu = menuData?.cpMenus || [];
  
  if (!page) {
    return <div>Page not found</div>;
  }
  
  return (
    <div>
      <nav>
        {menu.sort((a: any, b: any) => a.order - b.order).map((item: any) => (
          <a key={item._id} href={item.url}>{item.label}</a>
        ))}
      </nav>
      
      <h1>{page.name}</h1>
      <div dangerouslySetInnerHTML={{ __html: page.content }} />
    </div>
  );
}

export async function generateStaticParams() {
  const client = getClient();
  
  const { data } = await client.query({
    query: GET_PAGES,
    variables: { language: "mn" },
    context: {
      fetchOptions: {
        next: { revalidate: 60 }
      }
    }
  });
  
  return (data?.cpPages || []).map((page: any) => ({
    slug: page.slug,
  }));
}
