# Workflow runner

In this project we have a self-hosted GitHub Actions runner set up. To start the runner, you can use the following commands on the same VM the project is hosted on:

## Starting the GitHub Actions runner

```sh
# Switch to root user
sudo -i

# Navigate to the actions-runner ""home"" directory
# We do not have permissions to modify /home/, so it is placed in /opt/
cd /opt/ci-actions/actions-runner

# It set up as a service, so you can start/stop/restart it detachedly
./svc.sh status
# ./svc.sh start
# ./svc.sh stop
# ./svc.sh restart

# You run these commands as root user, but the service itself runs as the `ci-actions` user
```

### Accessing `ci-actions` user

If you need to switch to `ci-actions` user, you can do the following. You need to do it like this because the user has no password.

```sh
# Switch to the ci-actions user
sudo -iu ci-actions
```

You can then run the runner as interactively (you need to stop the process). I don't know why you would want to do that, but here is how.

```sh
# Assuming you are already ci-actions user
# sudo -iu ci-actions

cd /opt/ci-actions/actions-runner

# Start the runner interactively
./run.sh
```
