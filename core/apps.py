from django.apps import AppConfig


class CoreConfig(AppConfig):
    name = 'core'
    def ready(self):
        import core.signals

class UsersConfig(AppConfig):
    name = 'users'
    def ready(self):
        import users.signals

