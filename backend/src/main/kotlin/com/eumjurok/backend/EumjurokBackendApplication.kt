package com.eumjurok.backend

import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.runApplication
import org.springframework.data.jpa.repository.config.EnableJpaAuditing

@EnableJpaAuditing
@SpringBootApplication
class EumjurokBackendApplication

fun main(args: Array<String>) {
	runApplication<EumjurokBackendApplication>(*args)
}
