import { GraphQLClient } from 'graphql-request'

const SUBGRAPH_URL = `https://gateway-arbitrum.network.thegraph.com/api/${process.env.NEXT_PUBLIC_GRAPH_API_KEY}/subgraphs/id/CJLiXNdHXJ22BzWignD62gohDRVTYXJQVgU4qKJEtNVS`

export const graphqlClient = new GraphQLClient(SUBGRAPH_URL)
