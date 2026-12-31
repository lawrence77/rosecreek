# GOAL 

Build and deploy a website for `Rose Creek` golden retriever breeder. The website needs users to come and be able to view information for dogs, litters, about us, live feed, and a page for inquiries. Simultaneously, there needs to be an admin site to managed the information on the site. The admin needs to be able to login, add dogs, litters, photos, and text. And, then be able to create, update, or delete the dog/litter data/photos. 


# TODOs

1. Get the local setup working
2. Documentation and agents setup
3. Choose how to host the website. We need to do a deep dive investigation. Options:
   a. Tim, a family friend, mentioned that he used github pages to host his mom's restaurant website. Can you check if we can reuse his process https://github.com/etler/fourstreamskitchen.
   b. host the website on a cloud service like aws or gcp, possibly using an s3 bucket.
   c. cloudfare?
   d. load-balancer + cloud-hosted server (I'm familiar with Kubernetes, but is likely overkill)
   d. investigate other otpions, keeping prices affordable, less than $20 per month. 
4. Determine available and purchase the domain for the website. Preferably: rosecreekgolden(s).com or rosecreekgoldenretriever(s).com. Feel free to check if 's' or no 's' are available
5. Get the frontend deployed with a blank site saying `Coming Soon`. Have an image of `Violet` (the dog) on the site.
6. Setup CI and CD. Github Actions preferably. 
7. Get the frontend deployed with the angular components we have in the repo. 
8. Figure out how to deploy and manage the static assets, i.e. the photos of the dogs.
9. Backend. We need the admin site that Lauryn's mom can add/update/delete the dogs. This step will entail setting up managing assets like photos, dog and litter data. Likely a REST server and a database. 
10. Authentication. We need the admin authentication. Likely simple is better for 1st pass now.
11. Google Sheets integration? or email integration for the inquiries.
