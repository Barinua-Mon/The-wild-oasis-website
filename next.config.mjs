/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            //new URL('https://assets.example.com/account123/**')
            {
                protocol: "https",
                hostname: "vmrqerooocbjxufakccx.supabase.co",
                pathname: "/storage/v1/object/public/cabin-images/**",
                port: ""
            }
        ],
    },
    //output: "export"
};

export default nextConfig;
