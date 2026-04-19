import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
//types
import { typeDefs } from "./schema.js";
//db
import {games, authors, reviews} from "./db.js";

const resolvers = {
  Query: {
    games() {
      return games;
    },
    reviews() {
      return reviews;
    },
    review(_: any, args: { id: string }) {
      return reviews.find((review) => review.id === args.id);
    },
    authors() {
      return authors;
    },
  },
};
//server setup
const server = new ApolloServer({
  //typeDefs: this is for the type definitions and schemas to show the relationships between types
  typeDefs,
  // resolvers: this is for the resolver functions that define how to fetch data for each type
  resolvers
})

const { url } = await startStandaloneServer(server, {
  listen: {port: 4000}
});
console.log("server ready at port: " + url);