DO $$
DECLARE
    u_id VARCHAR;
    i INT;
BEGIN
    -- Get user_id for the email
    SELECT user_id INTO u_id FROM public.users WHERE email = 'aadi000091@gmail.com';
    
    IF u_id IS NOT NULL THEN
        FOR i IN 1..50 LOOP
            INSERT INTO public.contacts (
                id, 
                name, 
                email, 
                phone_number, 
                address, 
                description, 
                favorite, 
                user_id,
                picture,
                website_link,
                linked_in_link,
                cloudinary_image_public_id
            ) VALUES (
                gen_random_uuid()::varchar, 
                'Contact ' || i, 
                'contact' || i || '@test.com', 
                '98765432' || (i % 10)::text, 
                '123 Test St, City ' || i, 
                'Generated dummy contact ' || i, 
                (i % 5 = 0), -- Mark every 5th contact as favorite
                u_id,
                'https://static-00.iconduck.com/assets.00/profile-default-icon-2048x2045-u3j7s5nj.png',
                'https://example.com',
                'https://linkedin.com',
                NULL
            );
        END LOOP;
        RAISE NOTICE 'Inserted 50 contacts for user %', u_id;
    ELSE
        RAISE NOTICE 'User aadi000091@gmail.com not found for contact insertion.';
    END IF;
END $$;
