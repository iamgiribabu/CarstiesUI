import NextAuth, { Profile } from "next-auth"
import { OIDCConfig } from "next-auth/providers"
import DuendeIDS6Provider from "next-auth/providers/duende-identity-server6"
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    DuendeIDS6Provider({
        id : 'id-server',
        name: 'Identity Server',
        type: 'oidc',
        issuer: process.env.NEXTAUTH_ISSUER_BASE_URL || 'http://localhost:5001',
        clientId: process.env.NEXTAUTH_CLIENT_ID || 'nextApp',
        clientSecret: process.env.NEXTAUTH_CLIENT_SECRET || 'secret',
        authorization: { params: { scope: 'openid profile auctionApp' } },
        idToken: true
    } as OIDCConfig<Omit<Profile, 'username'>>),
  ],
  callbacks: {
    async authorized({auth}){
      return !!auth
    },
    async jwt ({ token, profile }) {
      if (profile) {
        token.username = profile.username;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.username = token.username;
      }
      return session;
    }
  }
})