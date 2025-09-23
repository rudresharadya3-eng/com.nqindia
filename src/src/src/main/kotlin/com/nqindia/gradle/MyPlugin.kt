package com.nqindia.gradle

import org.gradle.api.Plugin
import org.gradle.api.Project

class MyPlugin : Plugin<Project> {
    override fun apply(project: Project) {
        // Example: Print a message when plugin is applied
        project.tasks.register("helloPlugin") {
            it.doLast {
                println("✅ MyPlugin applied successfully!")
            }
        }
    }
}