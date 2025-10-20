# Travel Itinerary Planner - Setup Checklist

This checklist will help you get the application up and running.

## Prerequisites Checklist

- [ ] Node.js 18+ installed
- [ ] npm or yarn package manager installed
- [ ] Git installed (for version control)

## Account Setup Checklist

- [ ] Create a [Supabase](https://supabase.com) account
- [ ] Create a new Supabase project
- [ ] Note your Supabase project URL and anon key
- [ ] Create an [OpenAI](https://platform.openai.com) account
- [ ] Generate an OpenAI API key
- [ ] Create a [Mapbox](https://www.mapbox.com) account
- [ ] Get your Mapbox access token

## Installation Checklist

- [ ] Clone or download the repository
- [ ] Run `npm install` to install dependencies
- [ ] Copy `.env.example` to `.env.local`
- [ ] Fill in all environment variables in `.env.local`

## Database Setup Checklist

- [ ] Open your Supabase project dashboard
- [ ] Navigate to the SQL Editor
- [ ] Copy the contents of `supabase-setup.sql`
- [ ] Paste and run the SQL script in the Supabase SQL Editor
- [ ] Verify tables were created (trips, attractions, reservations)
- [ ] Verify Row Level Security is enabled on all tables

## Development Checklist

- [ ] Run `npm run dev` to start the development server
- [ ] Open `http://localhost:3000` in your browser
- [ ] Verify the home page loads correctly
- [ ] Test sign up functionality (if auth pages are created)
- [ ] Test sign in functionality (if auth pages are created)

## Production Deployment Checklist

- [ ] Run `npm run build` to verify production build works
- [ ] Choose a deployment platform (Vercel, Netlify, etc.)
- [ ] Set up environment variables in deployment platform
- [ ] Deploy the application
- [ ] Test authentication in production
- [ ] Test API routes in production
- [ ] Verify database connections work

## Optional Configuration

- [ ] Set up custom domain
- [ ] Configure email templates in Supabase
- [ ] Set up OAuth providers in Supabase Auth
- [ ] Configure CORS if needed
- [ ] Set up monitoring and error tracking
- [ ] Configure CI/CD pipeline

## Next Steps

After completing the setup, you can start building additional features:

1. **Authentication Pages**: Create login and signup pages
2. **Trip Management**: Build pages to create, view, edit, and delete trips
3. **Calendar Views**: Implement week and daily calendar views
4. **Map Integration**: Add interactive maps with Mapbox
5. **AI Suggestions**: Integrate the AI suggestion feature
6. **Drag & Drop**: Implement drag-and-drop functionality for attractions

## Troubleshooting

### Build Errors
- Make sure all dependencies are installed: `npm install`
- Clear Next.js cache: `rm -rf .next`
- Check TypeScript errors: `npm run lint`

### Database Errors
- Verify Row Level Security policies are set up correctly
- Check that your Supabase credentials are correct in `.env.local`
- Ensure tables were created successfully

### API Errors
- Check that API keys are set correctly in `.env.local`
- Verify API routes are returning expected responses
- Check browser console and terminal for error messages

### Styling Issues
- Verify Tailwind CSS is configured correctly
- Check that `globals.css` is imported in the layout
- Ensure Tailwind config includes all necessary paths

## Support

If you encounter issues:
1. Check the README.md for detailed documentation
2. Review the code comments for implementation details
3. Open an issue on GitHub with error details
4. Check Supabase and Next.js documentation

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Mapbox GL JS Documentation](https://docs.mapbox.com/mapbox-gl-js)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
