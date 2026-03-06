import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const userList = [
  { name: "hablu", password: "19731" },
  { name: "dablu", password: "013874" },
  { name: "Nue", password: "oweuiy" },
];
export const authOptions = {
  // Configure one or more authentication providers
  providers: [
    // ...add more providers here

    CredentialsProvider({
      // The name to display on the sign in form (e.g. 'Sign in with...')
      name: "Credentials",

      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
        secretCode: {
          label: "Secret code",
          type: "number",
          placeholder: "enter code",
        },
      },
      async authorize(credentials, req) {
        const { username, password, secretCode } = credentials;
        const user = userList.find((u) => u.name == username);
        if (!user) return null;
        const isePassWordOk=user.password==password;
        if(isePassWordOk){
            return user;
        }

        return null;
      },
    }),
  ],
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
