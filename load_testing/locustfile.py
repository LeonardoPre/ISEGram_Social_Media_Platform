from locust import HttpUser, task

class ISEgramUser(HttpUser):
    # post service
    @task
    def get_posts(self):
        self.client.get("/posts")

    # user service
    @task
    def get_profiles(self):
        self.client.get("/profiles")
